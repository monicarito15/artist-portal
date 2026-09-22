using Npgsql;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins("http://localhost:5173")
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

app.MapGet("/videos", async () =>
{
    var videos = new List<Video>();

    await using var conn = new NpgsqlConnection(connectionString);
    await conn.OpenAsync();

    await using var cmd = new NpgsqlCommand("SELECT id, title, category, date, duration, views, blob_name FROM videos ORDER BY id DESC", conn);
    await using var reader = await cmd.ExecuteReaderAsync();

    while (await reader.ReadAsync())
    {
        videos.Add(new Video(
            reader.GetInt32(0),
            reader.GetString(1),
            reader.GetString(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.IsDBNull(5) ? null : reader.GetString(5),
            reader.GetString(6)
        ));
    }

    return videos;
}).WithName("GetVideos");

app.Run();

record Video(int Id, string Title, string Category, string Date, string Duration, string? Views, string BlobName);
