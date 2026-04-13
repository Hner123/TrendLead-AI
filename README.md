# TrendLead AI

Production-ready foundation for a compliant lead discovery SaaS:

- `backend`: NestJS + Prisma + MySQL + BullMQ
- `web`: React + Vite + Tailwind

## Quick Start (Docker)

```bash
docker compose up --build
```

Services:

- Web: `http://localhost:5173`
- API: `http://localhost:3000/api/v1`
- MySQL: `localhost:3306`
- Redis: `localhost:6379`

## Local Start (Without Docker)

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run prisma:seed
npm run start:dev
```

Backend base URL: `http://localhost:3000/api/v1`
### 2) Frontend

```bash
cd web
cp .env.example .env
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Auth and RBAC

- Uses bearer auth when Clerk JWKS env vars are configured.
- Dev mode fallback uses header: `x-dev-user-id`.
- Role checks enforced via org membership (`OWNER`, `ADMIN`, `RESEARCHER`, `REVIEWER`, `SALES`).

## Implemented API Modules

- Organizations, members, projects
- Searches and trend query persistence
- Ad findings and page findings ingestion
- Leads, reviews, and score snapshots
- Enrichment jobs and CRM export records
- Outreach draft generation
- Compliance audit log API
- Integration adapters:
  - Meta ad/page search (mock or configured mode)
  - CRM payload preview
  - AI keyword clustering (rules fallback or OpenAI)
- Queue processors:
  - Enrichment processor
  - Lead scoring processor
  - CRM export processor

## Seed Data

Run:

```bash
cd backend
npm run prisma:seed
```

Seeded IDs:

- Organization: `org_seed_trendlead`
- Project: `proj_seed_gym`
- Search: `search_seed_gym`
- Lead: `lead_seed_1`
- Dev user for UI login: `owner_demo` (or `owner@trendlead.local` seeded user in DB)

## Tests

Backend e2e:

```bash
cd backend
npm run test:e2e -- --runInBand
```

## Compliance Notes

- This implementation is compliant-first: no unauthorized scraping logic included.
- All key mutations write audit records.
- Uncertain/automation-derived fields are designed to remain reviewable.

## External Credentials Needed To Go Fully Live

- Meta app access token and approved scopes
- Clerk issuer/JWKS config
- OpenAI API key
- Real CRM credentials (HubSpot/Salesforce/Pipedrive)
