# Charizard

Personal technical publishing platform.

- Backend: Strapi 5 (headless CMS)
- Frontend: Astro (to be developed separately)

## Local development

### Prerequisites

- Node.js 22 or newer (Active/Maintenance LTS range supported by Strapi)
- npm
- Docker + Docker Compose (for PostgreSQL)

### Environment

Copy the example environment file and adjust values as needed:

```bash
cp .env.example .env
```

`.env` is gitignored. `.env.example` is committed and holds the required keys.

### Database (PostgreSQL via Docker)

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Stop PostgreSQL:

```bash
docker compose down
```

Check database health:

```bash
docker compose ps
```

or

```bash
docker compose exec postgres pg_isready -U strapi -d strapi
```

### Backend (Strapi)

Start Strapi:

```bash
npm run develop
```

Admin panel:

```
http://localhost:1337/admin
```

## Useful Strapi commands

```bash
npm run develop
npm run start
npm run build
npx strapi version
```

## Reset local development database (destructive)

```bash
docker compose down -v
docker compose up -d postgres
```

## Current status

- Strapi 5 scaffolded with TypeScript and npm.
- PostgreSQL configured via Docker Compose.
- Uploaded media uses local storage.
- No content types have been created yet.

## Learn more

- [Strapi documentation](https://docs.strapi.io)
- [Strapi quick start](https://docs.strapi.io/cms/quick-start)
- [Strapi CLI](https://docs.strapi.io/cms/cli)
