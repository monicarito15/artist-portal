# Åge Aleksandersen — VIP Video Portal

Eksklusiv videoportal for Åge Aleksandersen. Fans betaler 99 NOK/mnd og får tilgang til private videoer, bak kulissene-innhold, intervjuer og livekonsertopptak.

## Tech stack

- **React + TypeScript + Vite** — frontend
- **Supabase Auth** — autentisering inkl. Google OAuth og email/passord
- **Supabase PostgreSQL** — database for videometadata
- **.NET 10 Web API** — backend som returnerer videoliste fra Supabase
- **Azure Blob Storage** — lagring av videofiler
- **Azure Static Web Apps** — hosting og CI/CD via GitHub Actions

## Funksjonalitet

- Innlogging og registrering via Supabase Auth (Google OAuth + email/passord)
- ProtectedRoute — kun innloggede brukere får tilgang til innhold
- Videogrid med søk, filtrering etter kategori og sortering
- Lazy loading — video lastes kun når brukeren trykker play
- Backend API i .NET som henter videoer fra Supabase
- Header matcher offisiell design på åge.no

## Kjør lokalt

**Frontend:**
```bash
npm install
npm run dev
```

**Backend (.NET API):**
```bash
cd VideoApi
dotnet run
```

Frontend kjører på `http://localhost:5173`, API på `http://localhost:5274`.

> API krever `appsettings.json` med Supabase connection string (ikke i git).

## Deploy

Push til `main` trigrer automatisk deploy til Azure Static Web Apps via GitHub Actions.

## Struktur

```
src/
  components/
    Header.tsx            # Sticky header med Åge-signatur og navigasjon
    VideoCard.tsx         # Videokort med thumbnail, badge og varighet
    FilmStripCarousel.tsx # Karusell på forsiden
  hooks/
    useAuth.ts            # Hook for auth-state via Supabase
  lib/
    supabase.ts           # Supabase-klient
  pages/
    Auth.tsx              # Felles auth-side (login + register tabs)
    Home.tsx              # Hovedside med søk, filtre og videogrid
    Admin.tsx             # Admin-panel
  services/
    azureStorage.ts       # Kaller .NET API for å hente videoer
VideoApi/
  Program.cs              # .NET API — henter videoer fra Supabase
  appsettings.json        # Konfigurasjon (ikke i git)
public/
  hero.jpg
  signature.png
```

## Utviklingsfaser

- [x] Fase 1 — Supabase Auth + login/register + ProtectedRoute
- [x] Fase 2 — .NET API + Supabase `videos`-tabell (lokal)
- [ ] Fase 3 — Deploy .NET API til Azure + merge til main
- [ ] Fase 4 — Tilgangskontroll + private Azure Blob URLs
- [ ] Fase 5 — Admin-panel (upload, rediger, slett video)
- [ ] Fase 6 — Stripe-abonnement (ved kommersialisering)

## Laget av

Carolina Cabrera Mera — [GitHub](https://github.com/monicarito15)
