<div align="center">

# angular-dotnet-postgres-docker-starter

**Temiz, minimal ve profesyonel bir full-stack başlangıç şablonu.**

<p>
  <a href="README.md"><img src="https://img.shields.io/badge/🇬🇧-English-2563eb?style=for-the-badge" alt="English"/></a>
  <a href="README.tr.md"><img src="https://img.shields.io/badge/🇹🇷-Türkçe-dc2626?style=for-the-badge" alt="Türkçe"/></a>
  <a href="README.de.md"><img src="https://img.shields.io/badge/🇩🇪-Deutsch-f59e0b?style=for-the-badge" alt="Deutsch"/></a>
</p>

[![CI](https://github.com/Berkekrd/angular-dotnet-postgres-docker-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Berkekrd/angular-dotnet-postgres-docker-starter/actions/workflows/ci.yml)
![Angular](https://img.shields.io/badge/Angular-21-dd0031?style=flat-square&logo=angular)
![.NET](https://img.shields.io/badge/.NET-10-512bd4?style=flat-square&logo=dotnet)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?style=flat-square&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ed?style=flat-square&logo=docker)

</div>

---

**Angular 21**, **ASP.NET Core 10 Web API**, **PostgreSQL 17** ve **Docker** kullanan, yeni full-stack projelere başlangıç noktası olarak kullanılabilecek temiz ve profesyonel bir şablon. Çalışan bir CRUD Görev Yöneticisi örneği içerir.

---

## Teknoloji Yığını

| Katman     | Teknoloji                               |
|------------|----------------------------------------|
| Frontend   | Angular 21 (Standalone Components)     |
| Backend    | ASP.NET Core 10 Web API                |
| ORM        | Entity Framework Core 10 + Npgsql 10   |
| Veritabanı | PostgreSQL 17                          |
| Container  | Docker + Docker Compose                |
| Web Sunucu | nginx 1.27 (Angular production build)  |
| API Docs   | OpenAPI (Scalar UI)                    |

---

## Mimari

```
Tarayıcı
  │
  ├─► http://localhost:4200  →  nginx (Angular build)
  │                                  │
  │                  /api/* proxy    │
  │                                  ▼
  └─► http://localhost:5001  →  ASP.NET Core
                                      │
                                      ▼
                               PostgreSQL 17
```

> nginx, tüm `/api/*` isteklerini backend container'ına iletir. Angular uygulaması relative URL kullanır ve hiçbir port bilgisi kodun içine gömülmez.

---

## Klasör Yapısı

```
├── backend/
│   ├── Controllers/        # API endpoint'leri
│   ├── Data/               # DbContext
│   ├── DTOs/               # İstek / Yanıt şekilleri
│   ├── Models/             # Domain entity'leri
│   ├── Services/           # İş mantığı
│   ├── Dockerfile
│   └── Program.cs
├── frontend/
│   ├── src/app/
│   │   ├── components/     # task-list, task-form
│   │   ├── models/
│   │   ├── services/
│   │   └── environments/
│   ├── Dockerfile
│   └── nginx.conf
├── scripts/                # Windows PowerShell yardımcıları
├── docker-compose.yml
├── .env.example
├── Makefile
└── README.md
```

---

## Gereksinimler

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- `make` (macOS/Linux'ta yerleşik; Windows: Chocolatey `choco install make` veya `scripts/` klasörü)

---

## Docker ile Çalıştırma

### 1. Klonla

```bash
git clone https://github.com/Berkekrd/angular-dotnet-postgres-docker-starter.git
cd angular-dotnet-postgres-docker-starter
```

### 2. Ortam değişkenlerini ayarla

```bash
cp .env.example .env
```

Port çakışması varsa `.env` dosyasını düzenle. macOS'ta AirPlay Receiver port 5000'i kullanır — bu yüzden backend varsayılan portu 5001 olarak ayarlandı.

### 3. Başlat

| Platform | Komut |
|----------|-------|
| **macOS / Linux** | `make up` |
| **Windows** | `.\scripts\up.ps1` veya `docker compose up --build` |

> `make up` komutu, harici disklerde Docker build'ini bozan macOS `._*` metadata dosyalarını otomatik temizler.

### 4. Adresleri aç

| Servis         | URL                                   |
|----------------|---------------------------------------|
| Frontend       | http://localhost:4200                 |
| Scalar (Docs)  | http://localhost:5001/scalar/v1       |
| OpenAPI JSON   | http://localhost:5001/openapi/v1.json |
| PostgreSQL     | localhost:5432                        |

### Durdurma

```bash
make down          # durdur (veri korunur)
make clean         # durdur + veritabanı volume'ünü sil
```

---

## API Endpoint'leri

| Method | Endpoint          | Açıklama              |
|--------|-------------------|-----------------------|
| GET    | `/api/tasks`      | Tüm görevleri getir   |
| GET    | `/api/tasks/{id}` | ID'ye göre getir      |
| POST   | `/api/tasks`      | Yeni görev oluştur    |
| PUT    | `/api/tasks/{id}` | Görevi güncelle       |
| DELETE | `/api/tasks/{id}` | Görevi sil            |

**POST gövdesi:**
```json
{ "title": "Market alışverişi", "description": "Süt, yumurta" }
```

**PUT gövdesi:**
```json
{ "title": "Market alışverişi", "description": "Süt, yumurta", "isCompleted": true }
```

---

## Ortam Değişkenleri

| Değişken            | Varsayılan     | Açıklama                                 |
|---------------------|----------------|------------------------------------------|
| `POSTGRES_DB`       | `taskdb`       | Veritabanı adı                           |
| `POSTGRES_USER`     | `taskuser`     | Veritabanı kullanıcı adı                 |
| `POSTGRES_PASSWORD` | `taskpassword` | Veritabanı şifresi                       |
| `FRONTEND_PORT`     | `4200`         | Angular host portu                       |
| `BACKEND_PORT`      | `5001`         | Backend host portu (Scalar UI)           |
| `POSTGRES_PORT`     | `5432`         | PostgreSQL host portu (pgAdmin/DBeaver)  |

---

## pgAdmin / DBeaver ile Bağlantı

| Alan         | Değer                                        |
|--------------|----------------------------------------------|
| Host         | `localhost`                                  |
| Port         | `.env` dosyasındaki `POSTGRES_PORT` (`5432`) |
| Veritabanı   | `.env` dosyasındaki `POSTGRES_DB` (`taskdb`) |
| Kullanıcı    | `.env` dosyasındaki `POSTGRES_USER`          |
| Şifre        | `.env` dosyasındaki `POSTGRES_PASSWORD`      |

---

## Docker Olmadan Yerel Geliştirme

**Backend:**
```bash
cd backend
dotnet run
# → http://localhost:5001
```

**Frontend:**
```bash
cd frontend
npm install
npm start
# → http://localhost:4200
```

---

## Gelecek Geliştirmeler

- JWT Kimlik Doğrulama ve Rol Tabanlı Yetkilendirme
- Birim ve Entegrasyon Testleri (xUnit + Jasmine)
- GET /api/tasks için sayfalama ve filtreleme
- Çoklu ortam dağıtımı (Azure, AWS, Railway)
- Angular Material veya Tailwind CSS arayüz yükseltmesi

---

## Lisans

MIT © 2026 Berke Karaduman — [LICENSE](LICENSE) dosyasına bakın
