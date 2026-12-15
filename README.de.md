<div align="center">

# angular-dotnet-postgres-docker-starter

**Ein sauberes, minimales und professionelles Full-Stack-Starter-Template.**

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

Eine wiederverwendbare Basis-Vorlage für Full-Stack-Anwendungen mit **Angular 21**, **ASP.NET Core 10 Web API**, **PostgreSQL 17** und **Docker**. Enthält ein vollständiges CRUD-Aufgabenverwaltungsbeispiel.

---

## Technologie-Stack

| Schicht      | Technologie                             |
|-------------|----------------------------------------|
| Frontend    | Angular 21 (Standalone Components)     |
| Backend     | ASP.NET Core 10 Web API                |
| ORM         | Entity Framework Core 10 + Npgsql 10   |
| Datenbank   | PostgreSQL 17                          |
| Container   | Docker + Docker Compose                |
| Webserver   | nginx 1.27 (Angular-Produktions-Build) |
| API-Docs    | OpenAPI (Scalar UI)                    |

---

## Architektur

```
Browser
  │
  ├─► http://localhost:4200  →  nginx (Angular-Build)
  │                                  │
  │               /api/* Proxy       │
  │                                  ▼
  └─► http://localhost:5001  →  ASP.NET Core
                                      │
                                      ▼
                               PostgreSQL 17
```

> nginx leitet alle `/api/*`-Anfragen an den Backend-Container weiter. Die Angular-App verwendet relative URLs — kein hartcodierter Port.

---

## Ordnerstruktur

```
├── backend/
│   ├── Controllers/        # API-Endpunkte
│   ├── Data/               # DbContext
│   ├── DTOs/               # Anfrage- / Antwortstrukturen
│   ├── Models/             # Domain-Entitäten
│   ├── Services/           # Geschäftslogik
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
├── scripts/                # Windows PowerShell-Hilfsskripte
├── docker-compose.yml
├── .env.example
├── Makefile
└── README.md
```

---

## Voraussetzungen

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- `make` (macOS/Linux integriert; Windows: Chocolatey `choco install make` oder `scripts/`-Ordner)

---

## Mit Docker starten

### 1. Klonen

```bash
git clone https://github.com/Berkekrd/angular-dotnet-postgres-docker-starter.git
cd angular-dotnet-postgres-docker-starter
```

### 2. Umgebungsvariablen konfigurieren

```bash
cp .env.example .env
```

Bei Port-Konflikten `.env` anpassen. Auf macOS belegt AirPlay Receiver Port 5000 — der Backend-Port ist daher standardmäßig auf 5001 gesetzt.

### 3. Starten

| Plattform | Befehl |
|-----------|--------|
| **macOS / Linux** | `make up` |
| **Windows** | `.\scripts\up.ps1` oder `docker compose up --build` |

> `make up` entfernt automatisch macOS-`._*`-Metadaten-Dateien, die Docker-Build-Fehler auf externen Laufwerken verursachen.

### 4. URLs öffnen

| Dienst         | URL                                   |
|----------------|---------------------------------------|
| Frontend       | http://localhost:4200                 |
| Scalar (Docs)  | http://localhost:5001/scalar/v1       |
| OpenAPI JSON   | http://localhost:5001/openapi/v1.json |
| PostgreSQL     | localhost:5432                        |

### Stoppen

```bash
make down          # Stoppen (Daten bleiben erhalten)
make clean         # Stoppen + Datenbank-Volume löschen
```

---

## API-Endpunkte

| Methode | Endpunkt          | Beschreibung          |
|---------|-------------------|-----------------------|
| GET     | `/api/tasks`      | Alle Aufgaben abrufen |
| GET     | `/api/tasks/{id}` | Aufgabe nach ID       |
| POST    | `/api/tasks`      | Aufgabe erstellen     |
| PUT     | `/api/tasks/{id}` | Aufgabe aktualisieren |
| DELETE  | `/api/tasks/{id}` | Aufgabe löschen       |

**POST-Body:**
```json
{ "title": "Einkaufen", "description": "Milch, Eier" }
```

**PUT-Body:**
```json
{ "title": "Einkaufen", "description": "Milch, Eier", "isCompleted": true }
```

---

## Umgebungsvariablen

| Variable            | Standard       | Beschreibung                              |
|---------------------|----------------|-------------------------------------------|
| `POSTGRES_DB`       | `taskdb`       | Datenbankname                             |
| `POSTGRES_USER`     | `taskuser`     | Datenbankbenutzer                         |
| `POSTGRES_PASSWORD` | `taskpassword` | Datenbankpasswort                         |
| `FRONTEND_PORT`     | `4200`         | Angular-Host-Port                         |
| `BACKEND_PORT`      | `5001`         | Backend-Host-Port (Scalar UI)             |
| `POSTGRES_PORT`     | `5432`         | PostgreSQL-Host-Port (pgAdmin/DBeaver)    |

---

## Verbindung mit pgAdmin / DBeaver

| Feld       | Wert                                           |
|------------|------------------------------------------------|
| Host       | `localhost`                                    |
| Port       | `POSTGRES_PORT` aus `.env` (`5432`)            |
| Datenbank  | `POSTGRES_DB` aus `.env` (`taskdb`)            |
| Benutzer   | `POSTGRES_USER` aus `.env`                     |
| Passwort   | `POSTGRES_PASSWORD` aus `.env`                 |

---

## Lokale Entwicklung (ohne Docker)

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

## Zukünftige Verbesserungen

- JWT-Authentifizierung und rollenbasierte Autorisierung
- Unit- und Integrationstests (xUnit + Jasmine)
- Paginierung und Filterung für GET /api/tasks
- Multi-Umgebungs-Deployment (Azure, AWS, Railway)
- Angular Material oder Tailwind CSS UI-Upgrade

---

## Lizenz

MIT © 2026 Berke Karaduman — siehe [LICENSE](LICENSE)
