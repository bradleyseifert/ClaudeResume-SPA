// Program.cs — ASP.NET Core minimal hosting for the Resume API
// Run: dotnet run  (defaults to http://localhost:5000)

var builder = WebApplication.CreateBuilder(args);

// ---- Services ----
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS — allow the Vite dev server (port 5173) and any localhost origin.
// Restrict origins in production to your actual domain.
builder.Services.AddCors(options =>
{
    options.AddPolicy("DevPolicy", policy =>
        policy.WithOrigins(
                "http://localhost:5173",  // Vite default
                "http://localhost:3000"   // CRA default
              )
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

// ---- Middleware pipeline ----
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("DevPolicy");
app.UseAuthorization();
app.MapControllers();

app.Run();
