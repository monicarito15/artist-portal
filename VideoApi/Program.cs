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

var videos = new[]
{
    new Video(1, "Lydstudio: Innspilling av 'Brenner'", "Backstage", "14. feb. 2025", "35:08", "9,9k"),
    new Video(2, "Midnatt – Akustisk sesjon", "Konsert", "08. jan. 2025", "18:22", "21,0k"),
    new Video(3, "Nattens Ekko – Live Oslo Spektrum", "Konsert", "15. nov. 2024", "1:42:10", "14,8k"),
    new Video(4, "Bak Scenen – Bergen Turneen", "Backstage", "03. okt. 2024", "28:45", "8,3k"),
    new Video(5, "Iskaldt Hjerte – Offisiell Musikkvideo", "Musikkvideo", "22. aug. 2024", "4:12", "32,1k"),
    new Video(6, "Intervju: Veien til toppen", "Intervju", "10. juli 2024", "52:30", "6,2k"),
    new Video(7, "Konsert Tromsø – Midnattssol", "Konsert", "01. juni 2024", "1:55:10", "18,4k"),
    new Video(8, "Sommernatt – Offisiell Musikkvideo", "Musikkvideo", "15. mai 2024", "3:58", "25,7k"),
    new Video(9, "Intervju – 50 år på scenen", "Intervju", "01. april 2024", "41:05", "11,3k"),
};

app.MapGet("/videos", () => videos).WithName("GetVideos");

app.Run();

record Video(int Id, string Title, string Category, string Date, string Duration, string Views);
