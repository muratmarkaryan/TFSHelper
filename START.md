# Hızlı Başlangıç Rehberi

Bu rehber, Bug Raporu Sistemini hızlıca çalıştırmanız için adım adım talimatlar içerir.

## 1️⃣ Azure DevOps Hazırlığı

### Personal Access Token (PAT) Oluşturma

1. Azure DevOps hesabınıza giriş yapın: `https://dev.azure.com`
2. Sağ üst köşedeki kullanıcı simgesine tıklayın
3. **"Personal access tokens"** seçeneğini seçin
4. **"+ New Token"** butonuna tıklayın
5. Token ayarları:
   - **Name:** Bug Report API
   - **Organization:** Organizasyonunuzu seçin
   - **Expiration:** İstediğiniz süreyi seçin (örn: 90 gün)
   - **Scopes:** "Custom defined" seçin
   - **Work Items:** **Read** yetkisini seçin ✓
6. **"Create"** butonuna tıklayın
7. **Token'ı kopyalayın ve güvenli bir yerde saklayın!** (Bir daha gösterilmeyecek)

### Gerekli Bilgiler

Aşağıdaki bilgileri not edin:

- **Organization URL:** `https://dev.azure.com/YOUR_ORGANIZATION`
- **PAT:** Yukarıda oluşturduğunuz token
- **Project Name:** Azure DevOps proje adınız

## 2️⃣ Backend API Kurulumu

### Adım 1: Konfigürasyon

`BugReportAPI/appsettings.json` dosyasını açın ve bilgilerinizi girin:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",
  "AzureDevOps": {
    "OrganizationUrl": "https://dev.azure.com/YOUR_ORGANIZATION",
    "PAT": "YOUR_PERSONAL_ACCESS_TOKEN_HERE",
    "ProjectName": "YOUR_PROJECT_NAME"
  }
}
```

**Örnek:**
```json
{
  "AzureDevOps": {
    "OrganizationUrl": "https://dev.azure.com/contoso",
    "PAT": "abcdef123456789xyzw",
    "ProjectName": "MyProject"
  }
}
```

### Adım 2: API'yi Başlatma

Terminal/Command Prompt açın ve şu komutları çalıştırın:

```bash
cd BugReportAPI
dotnet restore
dotnet run
```

✅ Başarılı olursa şu mesajı göreceksiniz:
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
```

🌐 Tarayıcıda test edin: `http://localhost:5000/swagger`

## 3️⃣ Frontend Kurulumu

### Adım 1: Bağımlılıkları Yükleme

Yeni bir terminal/command prompt açın:

```bash
cd bug-report-frontend
npm install
```

### Adım 2: Frontend'i Başlatma

```bash
npm run dev
```

✅ Başarılı olursa şu mesajı göreceksiniz:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

🌐 Tarayıcıda açın: `http://localhost:3000`

## 4️⃣ Test Etme

### API Testi

1. Tarayıcıda: `http://localhost:5000/api/bug-stats`
2. JSON response görmelisiniz:
```json
{
  "totalBugs": 5,
  "dateRange": {
    "from": "2025-10-12 ...",
    "to": "2025-10-15 ..."
  },
  "developerStats": [...]
}
```

### Frontend Testi

1. Tarayıcıda: `http://localhost:3000`
2. Dashboard'u görmelisiniz
3. İstatistik kartlarını kontrol edin
4. Developer kartlarına tıklayarak detayları görün

## 🐛 Sorun mu Yaşıyorsunuz?

### "Azure DevOps bağlantı hatası"
- ✅ PAT'in doğru olduğunu kontrol edin
- ✅ Organization URL'in doğru olduğunu kontrol edin
- ✅ Project Name'in doğru olduğunu kontrol edin
- ✅ PAT'in "Work Items - Read" yetkisine sahip olduğunu kontrol edin

### "API bağlantı hatası" (Frontend'de)
- ✅ Backend API'nin çalıştığını kontrol edin
- ✅ API'nin `http://localhost:5000` adresinde olduğunu kontrol edin
- ✅ CORS hatası varsa, backend'i yeniden başlatın

### "Veri görünmüyor"
- ✅ Azure DevOps'ta son 3 günde "Resolved" durumunda bug olup olmadığını kontrol edin
- ✅ Work Item Type'ın "Bug" olduğundan emin olun

### ".NET bulunamadı" hatası
- .NET 8 SDK'yı yükleyin: https://dotnet.microsoft.com/download

### "npm: command not found" hatası
- Node.js yükleyin: https://nodejs.org/

## 📊 Örnek Veri

Eğer sisteminizde veri yoksa, Azure DevOps'ta test için:

1. Bir bug oluşturun
2. Bug'ı "Resolved" durumuna getirin
3. Frontend'i yenileyin (🔄 Yenile butonu)

## 🎉 Başarılı!

Artık sisteminiz çalışıyor! 

- 📊 Dashboard'da istatistikleri görüyorsunuz
- 🔄 Her 30 saniyede otomatik güncelleniyor
- 👥 Developer'lara tıklayarak detayları görebiliyorsunuz

## 📝 Sonraki Adımlar

1. `appsettings.json` dosyasını `.gitignore`'a ekleyin (zaten eklendi)
2. PAT'inizi asla Git'e commit etmeyin
3. Production ortamında environment variables kullanın
4. Uygulamayı özelleştirin (renkler, süre, vb.)

---

**Yardıma mı ihtiyacınız var?** README.md dosyasındaki detaylı dokümantasyona bakın.
