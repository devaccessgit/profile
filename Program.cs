var builder = WebApplication.CreateBuilder(args);

// ✅ Adiciona suporte ao Razor Pages
builder.Services.AddRazorPages();

var app = builder.Build();

// ✅ Configura o pipeline HTTP
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
}

app.UseStaticFiles();

app.UseRouting();

// ✅ Mapeia as páginas Razor
app.MapRazorPages();

app.Run();
