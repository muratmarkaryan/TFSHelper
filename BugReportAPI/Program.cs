using Microsoft.TeamFoundation.WorkItemTracking.WebApi;
using Microsoft.TeamFoundation.WorkItemTracking.WebApi.Models;
using Microsoft.VisualStudio.Services.Common;
using Microsoft.VisualStudio.Services.WebApi;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp");
app.UseAuthorization();
app.MapControllers();

// API endpoint to get bug statistics
app.MapGet("/api/bug-stats", async (HttpContext context) =>
{
    try
    {
        var configuration = context.RequestServices.GetRequiredService<IConfiguration>();
        var organizationUrl = configuration["AzureDevOps:OrganizationUrl"];
        var personalAccessToken = configuration["AzureDevOps:PAT"];
        var projectName = configuration["AzureDevOps:ProjectName"];

        if (string.IsNullOrEmpty(organizationUrl) || string.IsNullOrEmpty(personalAccessToken))
        {
            return Results.BadRequest(new { error = "Azure DevOps ayarları yapılandırılmamış. appsettings.json dosyasını kontrol edin." });
        }

        var credentials = new VssBasicCredential(string.Empty, personalAccessToken);
        var connection = new VssConnection(new Uri(organizationUrl), credentials);
        var workItemTrackingHttpClient = connection.GetClient<WorkItemTrackingHttpClient>();

        // Son 3 gün için tarih hesaplama
        var threeDaysAgo = DateTime.UtcNow.AddDays(-3);
        var threeDaysAgoStr = threeDaysAgo.ToString("yyyy-MM-dd");

        // WIQL sorgusu - Son 3 günde çözülen bug'ları getir
        var wiql = new Wiql()
        {
            Query = $@"
                SELECT [System.Id], [System.Title], [System.AssignedTo], [Microsoft.VSTS.Common.ResolvedDate]
                FROM WorkItems
                WHERE [System.WorkItemType] = 'Bug'
                AND [System.State] = 'Resolved'
                AND [Microsoft.VSTS.Common.ResolvedDate] >= '{threeDaysAgoStr}'
                ORDER BY [Microsoft.VSTS.Common.ResolvedDate] DESC"
        };

        var result = await workItemTrackingHttpClient.QueryByWiqlAsync(wiql, projectName);

        if (result.WorkItems.Any())
        {
            var ids = result.WorkItems.Select(item => item.Id).ToArray();
            var workItems = await workItemTrackingHttpClient.GetWorkItemsAsync(
                ids,
                fields: new[] { "System.Id", "System.Title", "System.AssignedTo", "Microsoft.VSTS.Common.ResolvedDate", "System.CreatedDate" }
            );

            // Developer'lara göre gruplama
            var bugsByDeveloper = workItems
                .GroupBy(wi => wi.Fields.ContainsKey("System.AssignedTo") 
                    ? wi.Fields["System.AssignedTo"].ToString() 
                    : "Atanmamış")
                .Select(g => new
                {
                    Developer = g.Key?.Split('<')[0].Trim() ?? "Atanmamış",
                    BugCount = g.Count(),
                    Bugs = g.Select(wi => new
                    {
                        Id = wi.Id,
                        Title = wi.Fields.ContainsKey("System.Title") ? wi.Fields["System.Title"].ToString() : "",
                        ResolvedDate = wi.Fields.ContainsKey("Microsoft.VSTS.Common.ResolvedDate") 
                            ? wi.Fields["Microsoft.VSTS.Common.ResolvedDate"] 
                            : null
                    }).ToList()
                })
                .OrderByDescending(x => x.BugCount)
                .ToList();

            return Results.Ok(new
            {
                totalBugs = workItems.Count(),
                dateRange = new
                {
                    from = threeDaysAgo.ToString("yyyy-MM-dd HH:mm:ss"),
                    to = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss")
                },
                developerStats = bugsByDeveloper
            });
        }
        else
        {
            return Results.Ok(new
            {
                totalBugs = 0,
                dateRange = new
                {
                    from = threeDaysAgo.ToString("yyyy-MM-dd HH:mm:ss"),
                    to = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss")
                },
                developerStats = new List<object>()
            });
        }
    }
    catch (Exception ex)
    {
        return Results.Problem(
            detail: ex.Message,
            statusCode: 500,
            title: "Azure DevOps bağlantı hatası"
        );
    }
});

app.Run();
