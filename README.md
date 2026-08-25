# Åge Aleksandersen — VIP Video Portal

Eksklusiv videoportal for Åge Aleksandersen. Fans betaler 99 NOK/mnd og får tilgang til private videoer, bak kulissene-innhold, intervjuer og livekonsertopptak.

## Tech stack

- **React + TypeScript** — frontend
- **Vite** — build tool
- **Supabase Auth** — autentisering inkl. Google OAuth
- **Stripe** — abonnement 99 NOK/mnd
- **Azure Blob Storage** — lagring av videofiler (private containere + signed URLs)
- **Azure Static Web Apps** — hosting og CI/CD via GitHub Actions

## Funksjonalitet

- Innlogging og registrering via Supabase Auth (Google OAuth)
- ProtectedRoute — kun innloggede brukere får tilgang til innhold
- Videogrid med 3 kolonner (responsiv)
- Søk etter videoer
- Filtrer etter kategori: Live, Bak kulissene, Intervju, Q&A, Tutorial, Melding
- Sortering og grid/liste-visning
- Lazy loading — video lastes kun når brukeren trykker play
- Admin-panel for opplasting og administrasjon av videoer
- Header matcher offisiell design på åge.no

## Kjør lokalt

```bash
npm install
npm run dev
```

## Deploy

Push til `main` trigrer automatisk deploy til Azure Static Web Apps via GitHub Actions.

For å jobbe uten å bruke Azure-tokens, bruk `dev`-branchen:

```bash
git checkout dev
# ... gjør endringer ...
git checkout main
git merge dev
git push origin main
```

## Struktur

```
src/
  components/
    Header.tsx          # Sticky header med Åge-signatur og navigasjon
    VideoCard.tsx       # Videokort med thumbnail, badge og varighet
  hooks/
    useAuth.ts          # Hook for auth-state via Supabase
  lib/
    supabase.ts         # Supabase-klient
  pages/
    Auth.tsx            # Felles auth-side (login + register tabs)
    Login.tsx           # Innloggingsside
    Register.tsx        # Registreringsside
    Home.tsx            # Hovedside med søk, filtre og videogrid
    Admin.tsx           # Admin-panel
  services/
    azureStorage.ts     # Henter videoer fra Azure Blob Storage
public/
  hero.jpg              # Bakgrunnsbilde
  signature.png         # Åge sin signatur (logo)
```

## Utviklingsfaser

- [x] Fase 1 — Supabase Auth + login/register + ProtectedRoute
- [ ] Fase 2 — Stripe-abonnement + webhook
- [ ] Fase 3 — Tilgangskontroll + private Azure Blob URLs
- [ ] Fase 4 — Admin-panel (upload, rediger, slett video)
- [ ] Fase 5 — Lansering

## Laget av

Carolina Cabrera Mera — [GitHub](https://github.com/monicarito15)
