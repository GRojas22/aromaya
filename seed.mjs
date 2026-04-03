/**
 * Seed script: uploads mock products to Sanity CMS.
 * Run with: node seed.mjs
 * Requires SANITY_API_TOKEN in .env or environment.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load .env manually (no dotenv dependency needed)
const __dirname = dirname(fileURLToPath(import.meta.url));
try {
  const envContent = readFileSync(join(__dirname, '.env'), 'utf-8');
  for (const line of envContent.split('\n')) {
    const [key, ...rest] = line.split('=');
    if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
  }
} catch { /* .env not found, use process.env */ }

const TOKEN      = process.env.SANITY_API_TOKEN;
const PROJECT_ID = process.env.PUBLIC_SANITY_PROJECT_ID || 'qndudaz1';
const DATASET    = process.env.PUBLIC_SANITY_DATASET    || 'production';
const BASE_URL   = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01`;

if (!TOKEN) {
  console.error('ERROR: SANITY_API_TOKEN not set');
  process.exit(1);
}

// ─── Inline mock products (avoids ESM import issues) ─────────────────────────

const mockProducts = [
  {
    name: 'Encens Noir',
    slug: 'encens-noir',
    tagline: 'Humo sagrado en el filo del deseo.',
    collection: 'nuit-absolue',
    price: 285,
    sizes: [30, 50, 100],
    concentration: 'extrait',
    olfactoryFamily: 'oriental',
    images: [
      'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200&q=80',
    ],
    topNotes: ['Pink Pepper', 'Cardamom', 'Bergamot'],
    heartNotes: ['Church Incense', 'Labdanum', 'Rose Absolute'],
    baseNotes: ['Oud', 'Vetiver', 'Black Musk', 'Benzoin'],
    story: 'Nacido de un ritual a medianoche, Encens Noir traza la memoria de templos perdidos en el silencio. Su humo se enrosca como una pregunta sin respuesta — sagrado, sensual e irreversiblemente tuyo.',
    featured: true,
  },
  {
    name: 'Lumière Ambrée',
    slug: 'lumiere-ambree',
    tagline: 'Luz ámbar derramándose por el vitral de una catedral.',
    collection: 'lumiere-doree',
    price: 220,
    sizes: [30, 50, 100],
    concentration: 'edp',
    olfactoryFamily: 'oriental',
    images: [
      'https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=1200&q=80',
    ],
    topNotes: ['Mandarin', 'Grapefruit', 'Nutmeg'],
    heartNotes: ['Jasmine Sambac', 'Heliotrope', 'Iris'],
    baseNotes: ['Amber', 'Sandalwood', 'Tonka Bean', 'Vanilla Absolute'],
    story: 'Lumière Ambrée es el calor de una tarde de octubre destilado en una sola gota dorada. Pertenece a quienes se detienen el tiempo suficiente para dejarse sostener por la luz.',
    featured: true,
  },
  {
    name: 'Forêt Silencieuse',
    slug: 'foret-silencieuse',
    tagline: 'El bosque lo recuerda todo.',
    collection: 'terres-rares',
    price: 310,
    sizes: [50, 100],
    concentration: 'extrait',
    olfactoryFamily: 'woody',
    images: [
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=1200&q=80',
    ],
    topNotes: ['Green Accord', 'Juniper Berry', 'Cold Air'],
    heartNotes: ['Cedarwood', 'Fir Balsam', 'Petrichor'],
    baseNotes: ['Patchouli', 'Smoky Birch Tar', 'Moss', 'Musk'],
    story: 'En lo profundo de un bosque que ningún mapa ha trazado, la humedad se aferra a la corteza antigua y la luz se quiebra entre un dosel de silencio. Forêt Silencieuse es una peregrinación en un frasco.',
    featured: true,
  },
  {
    name: 'Sel Marin',
    slug: 'sel-marin',
    tagline: 'Sal sobre la piel calentada por el sol.',
    collection: 'signature',
    price: 195,
    sizes: [30, 50, 100],
    concentration: 'edp',
    olfactoryFamily: 'citrus',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80',
    ],
    topNotes: ['Sea Salt', 'Lemon', 'Neroli'],
    heartNotes: ['Ambrette', 'White Musk', 'Driftwood'],
    baseNotes: ['Cashmeran', 'Musks', 'Cedarwood'],
    story: 'El primer aliento después de emerger. El sol al cerrar la tarde. Sel Marin es ese segundo suspendido en que el cuerpo olvida todo menos el mar.',
    featured: false,
  },
  {
    name: 'Rose Noire',
    slug: 'rose-noire',
    tagline: 'Una rosa que creció en la oscuridad.',
    collection: 'nuit-absolue',
    price: 265,
    sizes: [30, 50],
    concentration: 'extrait',
    olfactoryFamily: 'floral',
    images: [
      'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=1200&q=80',
    ],
    topNotes: ['Black Currant', 'Saffron', 'Pepper'],
    heartNotes: ['Bulgarian Rose Absolute', 'Peony', 'Dark Oud'],
    baseNotes: ['Black Musk', 'Ebony Wood', 'Vetiver'],
    story: 'Rose Noire es una contradicción — delicada pero salvaje, luminosa pero en sombra. Es la fragancia de un secreto guardado durante décadas, finalmente pronunciado en voz alta a medianoche.',
    featured: false,
  },
  {
    name: 'Poivre Sauvage',
    slug: 'poivre-sauvage',
    tagline: 'Indomable. Sin concesiones.',
    collection: 'terres-rares',
    price: 245,
    sizes: [50, 100],
    concentration: 'cologne-intense',
    olfactoryFamily: 'woody',
    images: [
      'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=1200&q=80',
    ],
    topNotes: ['Timur Pepper', 'Ginger', 'Coriander'],
    heartNotes: ['Vetiver', 'Smoked Leather', 'Tobacco Leaf'],
    baseNotes: ['Oud Cambodge', 'Ambergris', 'Dark Resins'],
    story: 'Pimienta silvestre cosechada en altura, cuero envejecido por el viento y la lluvia — Poivre Sauvage habla en imperativos. No pide permiso.',
    featured: false,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function key() {
  return Math.random().toString(36).slice(2, 10);
}

function toPortableText(text) {
  return [{
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text, marks: [] }],
  }];
}

async function uploadImageFromUrl(url) {
  console.log(`    Descargando: ${url.slice(0, 70)}...`);
  const imgRes = await fetch(url);
  if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status} al descargar imagen`);
  const buffer = await imgRes.arrayBuffer();
  const contentType = imgRes.headers.get('content-type') || 'image/jpeg';

  const uploadRes = await fetch(`${BASE_URL}/assets/images/${DATASET}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': contentType,
    },
    body: buffer,
  });

  if (!uploadRes.ok) {
    const err = await uploadRes.text();
    throw new Error(`Error subiendo imagen: ${err}`);
  }

  const data = await uploadRes.json();
  return data.document._id;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
  console.log(`\nSeed Aromaya → Sanity (${PROJECT_ID}/${DATASET})\n${'─'.repeat(50)}`);

  const mutations = [];

  for (const p of mockProducts) {
    console.log(`\n▶ ${p.name}`);
    const imageRefs = [];

    for (const url of p.images) {
      try {
        const assetId = await uploadImageFromUrl(url);
        imageRefs.push({
          _type: 'image',
          _key: key(),
          asset: { _type: 'reference', _ref: assetId },
        });
        console.log(`    ✓ Asset: ${assetId}`);
      } catch (err) {
        console.warn(`    ✗ ${err.message}`);
      }
    }

    mutations.push({
      createOrReplace: {
        _id:  `product-${p.slug}`,
        _type: 'product',
        name: p.name,
        slug: { _type: 'slug', current: p.slug },
        tagline: p.tagline,
        collection: p.collection,
        price: p.price,
        sizes: p.sizes,
        concentration: p.concentration,
        olfactoryFamily: p.olfactoryFamily,
        images: imageRefs,
        topNotes: p.topNotes,
        heartNotes: p.heartNotes,
        baseNotes: p.baseNotes,
        story: toPortableText(p.story),
        featured: p.featured,
      },
    });

    console.log(`  ✓ Documento preparado`);
  }

  console.log(`\n${'─'.repeat(50)}\nEnviando ${mutations.length} mutaciones a Sanity...`);

  const res = await fetch(`${BASE_URL}/data/mutate/${DATASET}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Mutations fallidas: ${err}`);
  }

  const result = await res.json();
  console.log(`\n✅ Seed completado — ${result.results?.length ?? 0} documentos creados/actualizados\n`);
}

seed().catch(err => {
  console.error('\n❌ Error en seed:', err.message);
  process.exit(1);
});
