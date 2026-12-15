<div align="center">

# angular-dotnet-postgres-docker-starter

**A clean, minimal, and professional full-stack starter template.**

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

A reusable base template for full-stack applications featuring **Angular 21**, **ASP.NET Core 10 Web API**, **PostgreSQL 17**, and **Docker**. Includes a working CRUD Task Manager example.

---

## Tech Stack

| Layer      | Technology                              |
|------------|----------------------------------------|
| Frontend   | Angular 21 (Standalone Components)     |
| Backend    | ASP.NET Core 10 Web API                |
| ORM        | Entity Framework Core 10 + Npgsql 10   |
| Database   | PostgreSQL 17                          |
| Container  | Docker + Docker Compose                |
| Web Server | nginx 1.27 (Angular production build)  |
| API Docs   | OpenAPI (Scalar UI)                    |

---

## Architecture

```
Browser
  │
  ├─► http://localhost:4200  →  nginx (Angular build)
  │                                  │
  │                     /api/* proxy │
  │                                  ▼
  └─► http://localhost:5001  →  ASP.NET Core
                                      │
                                      ▼
                               PostgreSQL 17
```

> nginx proxies all `/api/*` requests to the backend container — the Angular app uses relative URLs and has no hardcoded port.

---

## Folder Structure

```
├── backend/
│   ├── Controllers/        # API endpoints
│   ├── Data/               # DbContext
│   ├── DTOs/               # Request / Response shapes
│   ├── Models/             # Domain entities
│   ├── Services/           # Business logic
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
├── scripts/                # Windows PowerShell helpers
├── docker-compose.yml
├── .env.example
├── Makefile
└── README.md
```

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- `make` (macOS/Linux built-in; Windows: Chocolatey `choco install make` or use `scripts/`)

---

## Running with Docker

### 1. Clone

```bash
git clone https://github.com/Berkekrd/angular-dotnet-postgres-docker-starter.git
cd angular-dotnet-postgres-docker-starter
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` if any port conflicts with existing applications (macOS AirPlay uses port 5000 — the default backend port is already set to 5001).

### 3. Start

| Platform | Command |
|----------|---------|
| **macOS / Linux** | `make up` |
| **Windows** | `.\scripts\up.ps1` or `docker compose up --build` |

> `make up` automatically removes macOS `._*` metadata files before building, preventing Docker context errors on external drives.

### 4. Open

| Service        | URL                                   |
|----------------|---------------------------------------|
| Frontend       | http://localhost:4200                 |
| Scalar (Docs)  | http://localhost:5001/scalar/v1       |
| OpenAPI JSON   | http://localhost:5001/openapi/v1.json |
| PostgreSQL     | localhost:5432                        |

### Stop

```bash
make down          # stop (data preserved)
make clean         # stop + delete database volume
```

---

## API Endpoints

| Method | Endpoint          | Description     |
|--------|-------------------|-----------------|
| GET    | `/api/tasks`      | Get all tasks   |
| GET    | `/api/tasks/{id}` | Get task by ID  |
| POST   | `/api/tasks`      | Create task     |
| PUT    | `/api/tasks/{id}` | Update task     |
| DELETE | `/api/tasks/{id}` | Delete task     |

**POST body:**
```json
{ "title": "Buy groceries", "description": "Milk, eggs" }
```

**PUT body:**
```json
{ "title": "Buy groceries", "description": "Milk, eggs", "isCompleted": true }
```

---

## Environment Variables

| Variable            | Default        | Description                             |
|---------------------|----------------|-----------------------------------------|
| `POSTGRES_DB`       | `taskdb`       | Database name                           |
| `POSTGRES_USER`     | `taskuser`     | Database username                       |
| `POSTGRES_PASSWORD` | `taskpassword` | Database password                       |
| `FRONTEND_PORT`     | `4200`         | Angular host port                       |
| `BACKEND_PORT`      | `5001`         | Backend host port (Scalar UI)           |
| `POSTGRES_PORT`     | `5432`         | PostgreSQL host port (pgAdmin/DBeaver)  |

---

## Connecting with pgAdmin / DBeaver

| Field    | Value                              |
|----------|------------------------------------|
| Host     | `localhost`                        |
| Port     | `POSTGRES_PORT` from `.env` (`5432`) |
| Database | `POSTGRES_DB` from `.env` (`taskdb`) |
| Username | `POSTGRES_USER` from `.env`        |
| Password | `POSTGRES_PASSWORD` from `.env`    |

---

## Local Development (without Docker)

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

## Future Improvements

- JWT Authentication & Role-based Authorization
- Unit & Integration Tests (xUnit + Jasmine)
- Pagination & filtering on GET /api/tasks
- Multi-environment deployment (Azure, AWS, Railway)
- Angular Material or Tailwind CSS UI upgrade

---

## License

MIT © 2026 Berke Karaduman — see [LICENSE](LICENSE)
