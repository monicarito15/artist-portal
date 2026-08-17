# Åge Aleksandersen — VIP Video Portal

Eksklusiv videoportal for Åge Aleksandersen. Lar fans se private videoer, bak kulissene-innhold, intervjuer og livekonsertopptak.

## Tech stack

- **React + TypeScript** — frontend
- **Vite** — build tool
- **Azure Blob Storage** — lagring av videofiler
- **Azure Static Web Apps** — hosting og CI/CD via GitHub Actions

## Funksjonalitet

- Videogrid med 3 kolonner (responsiv)
- Søk etter videoer
- Filtrer etter kategori: Live, Bak kulissene, Intervju, Q&A, Tutorial, Melding
- Sortering og grid/liste-visning
- Lazy loading — video lastes kun når brukeren trykker play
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
    Header.tsx       # Sticky header med Åge-signatur og navigasjon
    VideoCard.tsx    # Videocard med thumbnail, badge og varighet
  pages/
    Home.tsx         # Hovedside med søk, filtre og videogrid
  services/
    azureStorage.ts  # Henter videoer fra Azure Blob Storage
public/
  hero.jpg           # Bakgrunnsbilde
  signature.png      # Åge sin signatur (logo)
```

## Laget av

Carolina Cabrera Mera — [GitHub](https://github.com/monicarito15)
