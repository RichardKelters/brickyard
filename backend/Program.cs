var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/status", () => Results.Ok(new { status = "ok" }));

app.Run();
