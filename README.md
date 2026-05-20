# Portfolio Website

A full-stack personal portfolio website built with **.NET 8 Web API**, **Angular 17**, and **SQL Server**.

## Features

- **Profile** — Hero landing page with bio, skills (grouped by category with proficiency bars), experience timeline, education cards
- **Blog** — Article listing with search, tag filtering, pagination; individual post pages with rich HTML content rendering
- **Projects** — Project showcase with category filtering, featured projects, live demo & source code links, tech stack tags
- **Gallery** — Masonry photo grid with category filtering and keyboard-navigable lightbox viewer
- **Contact** — Contact form that stores messages in the database; sidebar with social links and info
- **Admin Panel** — Password-protected dashboard at `/admin` to manage all content (profile, skills, experience, education, projects, blog, gallery, messages)

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | .NET 8 Web API, Entity Framework Core 8 |
| Frontend  | Angular 17 (standalone components) |
| Database  | SQL Server                        |
| Fonts     | Playfair Display, DM Sans, JetBrains Mono |
| Design    | Dark luxury theme with amber/gold accents |

## Project Structure

```
portfolio/
├── backend/
│   ├── Program.cs                  # App entry, DI, middleware
│   ├── PortfolioApi.csproj         # .NET project file
│   ├── appsettings.json            # Connection string & config
│   ├── Models/Entities.cs          # EF Core entity models
│   ├── DTOs/DTOs.cs                # Request/response DTOs
│   ├── Data/PortfolioDbContext.cs   # DB context with seeding
│   ├── Services/Services.cs        # Business logic layer
│   ├── Controllers/Controllers.cs  # API endpoints
│   ├── database-setup.sql          # Manual DB setup script
│   └── wwwroot/uploads/            # File upload storage
│
├── frontend/
│   ├── angular.json
│   ├── package.json
│   ├── proxy.conf.json             # Dev proxy for uploads
│   ├── tsconfig.json / tsconfig.app.json
│   └── src/
│       ├── main.ts
│       ├── index.html
│       ├── styles.css
│       ├── environments/environment.ts
│       └── app/
│           ├── app.component.ts
│           ├── app.config.ts           # Routes & providers
│           ├── models/models.ts        # TypeScript interfaces
│           ├── services/api.service.ts # HTTP services
│           ├── guards/admin.guard.ts   # Admin route guard
│           ├── components/
│           │   ├── navbar/navbar.component.ts
│           │   └── footer/footer.component.ts
│           └── pages/
│               ├── home/home.component.ts
│               ├── blog/blog-list.component.ts
│               ├── blog/blog-detail.component.ts
│               ├── projects/projects.component.ts
│               ├── gallery/gallery.component.ts
│               ├── contact/contact.component.ts
│               └── admin/
│                   ├── admin-login.component.ts
│                   ├── admin-shell.component.ts
│                   ├── admin-profile.component.ts
│                   ├── admin-projects.component.ts
│                   ├── admin-blog.component.ts
│                   ├── admin-gallery.component.ts
│                   └── admin-messages.component.ts
```

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/) and npm
- [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (Express edition works fine)
- Angular CLI: `npm install -g @angular/cli@17`

## Setup & Run

### 1. Database

The backend auto-creates the database on first startup via `EnsureCreated()`. Just ensure SQL Server is running.

Update the connection string in `backend/appsettings.json` if needed:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=PortfolioDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

### 2. Backend

```bash
cd backend
dotnet restore
dotnet run
```
API starts at **http://localhost:5000** with Swagger at `/swagger`.

### 3. Frontend

```bash
cd frontend
npm install
ng serve
```
App opens at **http://localhost:4200**.

### 4. Admin Panel

Navigate to **http://localhost:4200/admin** and log in with the password set in `frontend/src/environments/environment.ts` (default: `admin123`).

From the admin panel you can manage your profile, add skills/experience/education, create blog posts, manage projects, upload gallery photos, and read contact messages.

## Customization

- **Admin password**: Change `adminPassword` in `frontend/src/environments/environment.ts`
- **Theme colors**: Amber accent `#f59e0b` used throughout — search and replace to change
- **Fonts**: Loaded from Google Fonts in `index.html` — swap the `<link>` tag
- **Navbar brand**: Edit in `navbar.component.ts`

## License

MIT
