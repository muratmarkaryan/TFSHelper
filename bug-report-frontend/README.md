# Bug Report Frontend

React + Vite ile geliştirilmiş modern bug raporu dashboard'u.

## Özellikler

- 🎨 Modern ve responsive UI/UX
- 🌙 Dark theme
- 📊 Gerçek zamanlı istatistikler
- 🔄 Otomatik yenileme (30 saniye)
- 📱 Mobil uyumlu
- ⚡ Hızlı performans (Vite)

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

Uygulama `http://localhost:3000` adresinde çalışacak.

## Build

Production build oluşturmak için:
```bash
npm run build
```

Build çıktısı `dist/` klasöründe oluşturulacak.

## Teknolojiler

- React 18.2
- Vite 5.0
- Axios (API çağrıları için)
- Modern CSS3 (Grid, Flexbox, Animations)

## Ekran Görüntüleri

### Ana Dashboard
- Toplam bug sayısı
- Developer sayısı
- Tarih aralığı
- Developer listesi

### Developer Detayları
- Her developer'ın çözdüğü bug sayısı
- Çözülen bug'ların listesi
- Bug ID ve başlıkları
- Çözüm tarihleri

## API Entegrasyonu

Frontend, `http://localhost:5000/api/bug-stats` endpoint'ini kullanır.

API URL'ini değiştirmek için `src/App.jsx` dosyasındaki `API_URL` sabitini güncelleyin:

```javascript
const API_URL = 'http://localhost:5000/api/bug-stats'
```

## Özelleştirme

### Renk Teması

`src/App.css` dosyasındaki CSS değişkenlerini düzenleyerek renk temasını özelleştirebilirsiniz:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --success-color: #10b981;
  --error-color: #ef4444;
  /* ... */
}
```

### Yenileme Süresi

Otomatik yenileme süresini değiştirmek için `src/App.jsx` dosyasında:

```javascript
const interval = setInterval(fetchBugStats, 30000) // 30 saniye
```

## Tarayıcı Desteği

- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)
