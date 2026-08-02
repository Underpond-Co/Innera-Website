# INNERA Website

Javni sajt za mobilnu aplikaciju **INNERA** (innera-app.com) — potreban za objavu aplikacije na App Store i Google Play.

## Stranice

| Ruta | Sadržaj |
|---|---|
| `/` | Landing stranica (predstavljanje aplikacije) |
| `/politika-privatnosti` | Politika privatnosti (obavezan URL za store) |
| `/uslovi-koriscenja` | Uslovi korišćenja |
| `/brisanje-naloga` | Javna stranica za zahtev za brisanje naloga (obavezno za Google Play Data Safety) |

Žuto označena polja iz pravnog nacrta koja još nisu popunjena prikazana su na sajtu kao žuti `<mark>` elementi — pretraži `<mark>` u `app/politika-privatnosti/page.tsx` i `app/uslovi-koriscenja/page.tsx` kada budu poznati konačni podaci.

## Tehnologije

- [Next.js](https://nextjs.org) (App Router) + TypeScript + Tailwind CSS v4
- Font: [Satoshi](https://www.fontshare.com/fonts/satoshi) (Fontshare CDN)
- Dizajn prati Figma dizajn mobilne aplikacije (boje: `#3E8FC2` brand, `#2E3A46` tekst, gradijent `#B7E8FF → #E3F6FF`)

## Pokretanje

```bash
npm install
npm run dev
```

Sajt je dostupan na [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Sve stranice su statičke, pa se sajt može hostovati bilo gde (Vercel, Netlify, AWS...).
