# Bug Raporu Sistemi

Bu proje, Azure DevOps üzerinde son 3 günde çözülen bug'ları ve hangi developer'ın kaç bug çözdüğünü gösteren bir sistemdir.

## 🏗️ Sistem Mimarisi

Sistem iki ana bileşenden oluşur:

1. **BugReportAPI** - C# .NET 8 Web API (Microsoft.TeamFoundation kütüphaneleri kullanarak)
2. **bug-report-frontend** - React + Vite ile geliştirilmiş modern web arayüzü

## 📋 Özellikler

- ✅ Son 3 günde çözülen bug'ların listelenmesi
- ✅ Developer bazında istatistikler
- ✅ Her developer'ın çözdüğü bug'ların detayları
- ✅ Gerçek zamanlı otomatik güncelleme (30 saniye)
- ✅ Modern ve responsive kullanıcı arayüzü
- ✅ Azure DevOps / TFS entegrasyonu

## 🚀 Kurulum

### Ön Gereksinimler

- .NET 8 SDK
- Node.js (v18 veya üzeri)
- Azure DevOps hesabı ve Personal Access Token (PAT)
- Git

### Backend API Kurulumu

1. BugReportAPI klasörüne gidin:
```bash
cd BugReportAPI
```

2. `appsettings.json` dosyasını düzenleyin ve Azure DevOps bilgilerinizi girin:
```json
{
  "AzureDevOps": {
    "OrganizationUrl": "https://dev.azure.com/YOUR_ORGANIZATION",
    "PAT": "YOUR_PERSONAL_ACCESS_TOKEN",
    "ProjectName": "YOUR_PROJECT_NAME"
  }
}
```

3. NuGet paketlerini yükleyin ve uygulamayı çalıştırın:
```bash
dotnet restore
dotnet run
```

API şu adreste çalışacak: `http://localhost:5000`

### Frontend Kurulumu

1. bug-report-frontend klasörüne gidin:
```bash
cd bug-report-frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

Frontend şu adreste çalışacak: `http://localhost:3000`

## 🔑 Azure DevOps Personal Access Token (PAT) Oluşturma

1. Azure DevOps'a giriş yapın
2. Sağ üst köşeden kullanıcı ayarlarına tıklayın
3. "Personal access tokens" seçeneğini seçin
4. "New Token" butonuna tıklayın
5. Token için bir isim verin (örn: "Bug Report API")
6. Scopes bölümünde "Work Items" - "Read" yetkisini seçin
7. Token'ı oluşturun ve güvenli bir yerde saklayın

## 📊 API Endpoints

### GET /api/bug-stats

Son 3 günde çözülen bug istatistiklerini getirir.

**Response Örneği:**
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
          "Title": "Login sayfası hatası düzeltildi",
          "ResolvedDate": "2025-10-15T10:30:00Z"
        }
      ]
    }
  ]
}
```

## 🎨 Frontend Özellikleri

- **Modern UI/UX**: Gradient renkler, animasyonlar ve modern tasarım
- **Responsive Design**: Mobil ve masaüstü uyumlu
- **Dark Theme**: Göz yormayan karanlık tema
- **Otomatik Yenileme**: Her 30 saniyede bir otomatik veri güncelleme
- **Detaylı Görünüm**: Developer'lara tıklayarak çözdükleri bug'ları görüntüleme
- **İstatistikler**: Toplam bug sayısı, developer sayısı özet kartları

## 🛠️ Teknolojiler

### Backend
- .NET 8.0
- Microsoft.TeamFoundationServer.Client 19.225.1
- Microsoft.VisualStudio.Services.Client 19.225.1
- Swagger/OpenAPI

### Frontend
- React 18.2
- Vite 5.0
- Axios 1.6
- Modern CSS3 (Gradients, Animations, Grid, Flexbox)

## 📝 Geliştirme

### Backend Geliştirme
```bash
cd BugReportAPI
dotnet watch run
```

### Frontend Geliştirme
```bash
cd bug-report-frontend
npm run dev
```

### Production Build
```bash
# Frontend
cd bug-report-frontend
npm run build

# Backend
cd BugReportAPI
dotnet publish -c Release
```

## 🔒 Güvenlik Notları

- Personal Access Token'ınızı asla kaynak koduna eklemeyin
- `appsettings.json` dosyasını `.gitignore`'a ekleyin
- Production ortamında environment variables kullanın
- CORS ayarlarını production için düzenleyin

## 📖 Kullanım

1. Backend API'yi başlatın
2. Frontend uygulamasını başlatın
3. Tarayıcıda `http://localhost:3000` adresine gidin
4. Dashboard'da son 3 günde çözülen bug istatistiklerini görüntüleyin
5. Developer kartlarına tıklayarak detaylı bug listesini görün

## 🐛 Sorun Giderme

### API Bağlantı Hatası
- Backend API'nin çalıştığından emin olun
- `appsettings.json` dosyasındaki Azure DevOps bilgilerini kontrol edin
- PAT'in geçerli olduğunu ve doğru yetkilere sahip olduğunu kontrol edin

### CORS Hatası
- Backend'de CORS ayarlarının doğru yapılandırıldığını kontrol edin
- Frontend'in doğru portta (3000) çalıştığından emin olun

### Veri Görünmüyor
- Azure DevOps projesinde son 3 günde çözülen bug olup olmadığını kontrol edin
- Work Item Type'ın "Bug" olduğundan emin olun
- Work Item State'in "Resolved" olduğundan emin olun

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 👨‍💻 Katkıda Bulunma

Katkılarınızı bekliyoruz! Pull request göndermekten çekinmeyin.
