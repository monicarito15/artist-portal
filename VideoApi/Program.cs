using Npgsql;
using System.Net;
using System.Net.Sockets;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins(
            "http://localhost:5173",
            "https://lemon-grass-0fa3f7310.7.azurestaticapps.net"
        )
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowReact");

var connectionString = builder.Configuration.GetConnectionString("Supabase")
    ?? throw new Exception("Supabase connection string not found in appsettings.json");

var supabaseHost = new NpgsqlConnectionStringBuilder(connectionString).Host!;

var blobBaseUrl = builder.Configuration["AZURE_BLOB_BASE_URL"]
    ?? throw new Exception("AZURE_BLOB_BASE_URL not found in configuration");

app.MapGet("/videos", async () =>
{
    var videos = new List<Video>();

    // Force IPv4 per request — Azure App Service F1 on Linux does not support outbound IPv6
    var ipv4 = (await Dns.GetHostAddressesAsync(supabaseHost, AddressFamily.InterNetwork)).First();
    var ipv4ConnectionString = connectionString.Replace($"Host={supabaseHost}", $"Host={ipv4};SSL Host={supabaseHost}");

    await using var conn = new NpgsqlConnection(ipv4ConnectionString);
    await conn.OpenAsync();

    await using var cmd = new NpgsqlCommand("SELECT id, title, category, date, duration, views, blob_name, thumbnail_name FROM videos ORDER BY id DESC", conn);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        var blobName = reader.GetString(6);
        var thumbnailName = reader.IsDBNull(7) ? null : reader.GetString(7);

        videos.Add(new Video(
            reader.GetInt32(0),
            reader.GetString(1),
            reader.GetString(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.IsDBNull(5) ? null : reader.GetString(5),
            $"{blobBaseUrl}/videos/{blobName}",
            thumbnailName != null ? $"{blobBaseUrl}/thumbnails/{thumbnailName}" : null
        ));
    }

    return videos;
}).WithName("GetVideos");

app.Run();

record Video(int Id, string Title, string Category, string Date, string Duration, string? Views, string VideoUrl, string? ThumbnailUrl);
