# Bradley Seifert — Resume SPA

A production-grade single-page resume application.
**Frontend:** React (Vite) · **Backend:** ASP.NET Core 8 Web API

---

## Project Structure

```
resume-spa/
├── src/
│   ├── App.jsx          ← Full React SPA (single file)
│   └── App.css          ← All styles (dark editorial aesthetic)
└── api/
    ├── Program.cs
    ├── ResumeApi.csproj
    ├── Controllers/
    │   └── ResumeController.cs
    └── Models/
        └── ResumeModels.cs
```

---

## Running Locally

### 1 — Backend (ASP.NET Core)

```bash
cd api
dotnet run
# → Listening on http://localhost:5000
# → Swagger UI at http://localhost:5000/swagger
```

### 2 — Frontend (React / Vite)

```bash
# From project root — scaffold a new Vite project if needed:
npm create vite@latest client -- --template react
cd client

# Copy src/App.jsx and src/App.css into client/src/
# Then install and run:
npm install
npm run dev
# → http://localhost:5173
```

The React app will call `http://localhost:5000/api/resume` on load.
If the API is unreachable, it silently falls back to embedded data so
the UI still works standalone.

---

## Customisation

| What                      | Where                                  |
|---------------------------|----------------------------------------|
| Resume content            | `ResumeController.cs` → `GetResumeData()` |
| Load from a database      | Inject a repository into the controller  |
| Add new sections          | Add fields to `ResumeDto` + new React component |
| Change colour palette     | CSS variables in `App.css` `:root`     |
| Change fonts              | `@import` in `App.css` + `--serif`/`--sans` vars |

---

## API Endpoints

| Method | Path          | Description          |
|--------|---------------|----------------------|
| GET    | /api/resume   | Full resume payload  |
| GET    | /swagger      | Swagger UI (dev only)|
