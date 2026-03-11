# 🦷 Dental Klinik — React Web Sitesi

Diş klinikleri için hazırlanmış, modern ve tam işlevsel React web sitesi şablonu.  
Lacivert & Altın renk teması, mobil uyumlu tasarım ve tıklanabilir iletişim özellikleri içerir.

---

## 🚀 Kurulum

### 1. Gereksinimler
- [Node.js](https://nodejs.org) (v16 veya üzeri)
- npm (Node.js ile birlikte gelir)

### 4. Başlat
```bash
npm start
```
Tarayıcı otomatik olarak `http://localhost:3000` adresinde açılır.

---

## 📁 Proje Yapısı

```
src/
├── App.js                  → Ana dosya, tüm bölümleri birleştirir
├── constants.js            → Klinik bilgileri ve içerikler (buradan düzenle!)
├── styles/
│   └── global.css          → Ortak stiller ve renk değişkenleri
└── components/
    ├── Navbar.jsx           → Üst menü (sabit, scroll ile değişen)
    ├── Hero.jsx             → Ana banner bölümü
    ├── Hizmetler.jsx        → Hizmet kartları
    ├── Hakkimizda.jsx       → Hakkımızda + istatistikler
    ├── Yorumlar.jsx         → Hasta yorumları
    ├── Iletisim.jsx         → İletişim + harita butonu
    └── Footer.jsx           → Alt bilgi
```

---



## 📱 İnteraktif Özellikler

| Özellik | Nasıl Çalışır |
|---|---|
| 📞 Telefon | Tıklayınca doğrudan arama başlar (`tel:` protokolü) |
| 📍 Adres | Tıklayınca Google Haritalar açılır |
| 💬 WhatsApp | Tıklayınca WhatsApp sohbeti açılır |
| ✉️ E-posta | Tıklayınca mail uygulaması açılır |
| 💬 Sabit Buton | Sağ altta her zaman görünen WhatsApp butonu |

---


## 🧰 Kullanılan Teknolojiler

- **React** — UI framework
- **CSS Modules** — Component bazlı stiller
- **Google Fonts** — Cormorant Garamond + DM Sans
- **Intersection Observer API** — Scroll animasyonları

---

> Bu proje React öğrenmek amacıyla geliştirilmiştir.  
> Ticari kullanım için içerikleri kendi bilgilerinizle güncelleyiniz.
