# Aromaya Studio

Sanity CMS para el sitio Aromaya Perfumes.

## Setup

```bash
cd studio
npm install
npm run dev       # Corre studio en http://localhost:3333
npm run deploy    # Publica el studio en studio.sanity.io
```

## Configuración de CORS

Para que el sitio en Vercel pueda consultar la API de Sanity,
agrega los orígenes en: https://sanity.io/manage → proyecto qndudaz1 → API → CORS Origins

- `https://aromaya.vercel.app`
- `http://localhost:4321` (desarrollo local)
- `http://localhost:4322`
