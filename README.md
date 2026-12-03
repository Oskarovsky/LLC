# DevOne

Public marketing + portfolio site for the software company (working name **DevOne**).

## Stack

- **Next.js** (App Router) + TypeScript + Tailwind
- Locales: `pl` / `en` under `/[lang]`
- Brand rename: edit `src/config/brand.ts` (+ dictionaries)

Easy to extend: copy lives in JSON dictionaries, portfolio metadata in `src/config/portfolio.ts`, sections as isolated components.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — proxy redirects to `/pl` or `/en` from `Accept-Language`.

## Scripts

- `npm run dev` — local server
- `npm run build` — static export to `out/`
- `./deploy/deploy-to-vps.sh` — rsync `out/` → VPS `labs.slyk.pl`

## Production

- URL: **https://labs.slyk.pl**
- Host: `91.205.75.145` · files: `/var/www/slyk/labs`
- DNS: `A labs.slyk.pl → 91.205.75.145`

## Repo

Remote: [Oskarovsky/LLC](https://github.com/Oskarovsky/LLC) · default branch `master`
