# Bug Report API

C# .NET 8 Web API kullanarak Azure DevOps'tan bug istatistiklerini çeken backend servis.

## Özellikler

- Microsoft.TeamFoundation kütüphaneleri ile Azure DevOps entegrasyonu
- Son 3 günde çözülen bug'ların listelenmesi
- Developer bazında gruplama ve istatistikler
- CORS desteği (React frontend için)
- Swagger/OpenAPI dokümantasyonu

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
dotnet restore
```

2. `appsettings.json` dosyasını yapılandırın:
```json
{
  "AzureDevOps": {
    "OrganizationUrl": "https://dev.azure.com/YOUR_ORGANIZATION",
    "PAT": "YOUR_PERSONAL_ACCESS_TOKEN",
    "ProjectName": "YOUR_PROJECT_NAME"
  }
}
```

3. Uygulamayı çalıştırın:
```bash
dotnet run
```

API `http://localhost:5000` adresinde çalışacak.

## API Endpoint

### GET /api/bug-stats

Son 3 günde çözülen bug istatistiklerini getirir.

**Query Parameters:** Yok

**Response:**
```json
{
  "totalBugs": 15,
  "dateRange": {
    "from": "2025-10-12 00:00:00",
    "to": "2025-10-15 14:30:00"
  },
  "developerStats": [
    {
      "Developer": "Ahmet Yılmaz",
      "BugCount": 7,
      "Bugs": [
        {
          "Id": 12345,
          "Title": "Bug başlığı",
          "ResolvedDate": "2025-10-15T10:30:00Z"
        }
      ]
    }
  ]
}
```

## Swagger UI

API çalıştığında Swagger UI'ya erişebilirsiniz:
`http://localhost:5000/swagger`

## WIQL Sorgusu

API, aşağıdaki WIQL sorgusunu kullanır:

```sql
SELECT [System.Id], [System.Title], [System.AssignedTo], [Microsoft.VSTS.Common.ResolvedDate]
FROM WorkItems
WHERE [System.WorkItemType] = 'Bug'
AND [System.State] = 'Resolved'
AND [Microsoft.VSTS.Common.ResolvedDate] >= '{3 gün önce}'
ORDER BY [Microsoft.VSTS.Common.ResolvedDate] DESC
```

## Bağımlılıklar

- Microsoft.TeamFoundationServer.Client (19.225.1)
- Microsoft.VisualStudio.Services.Client (19.225.1)
- Swashbuckle.AspNetCore (6.5.0)

## Güvenlik

- PAT'inizi asla kaynak koduna eklemeyin
- `appsettings.json` dosyası `.gitignore`'a eklenmiştir
- Production ortamında environment variables kullanın
