/**
 * Seed: Le Beau
 * Run: node seed-le-beau.mjs
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
try {
  const env = readFileSync(join(__dirname, '.env'), 'utf-8');
  for (const line of env.split('\n')) {
    const [k, ...v] = line.split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  }
} catch { /* usar process.env */ }

const TOKEN      = process.env.SANITY_API_TOKEN;
const PROJECT_ID = process.env.PUBLIC_SANITY_PROJECT_ID || 'qndudaz1';
const DATASET    = process.env.PUBLIC_SANITY_DATASET    || 'production';
const BASE_URL   = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01`;

if (!TOKEN) { console.error('ERROR: SANITY_API_TOKEN no definido'); process.exit(1); }

const key = () => Math.random().toString(36).slice(2, 10);

function toPortableText(text) {
  return text.split('\n\n').filter(Boolean).map(para => ({
    _type: 'block', _key: key(), style: 'normal', markDefs: [],
    children: [{ _type: 'span', _key: key(), text: para.trim(), marks: [] }],
  }));
}

async function uploadImage(url) {
  console.log(`  Descargando: ${url.slice(0, 72)}...`);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const buf = await r.arrayBuffer();
  const up = await fetch(`${BASE_URL}/assets/images/${DATASET}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': r.headers.get('content-type') || 'image/jpeg',
    },
    body: buf,
  });
  if (!up.ok) throw new Error(await up.text());
  const { document: doc } = await up.json();
  return doc._id;
}

const product = {
  name: 'Le Beau',
  slug: 'le-beau',
  tagline: 'La belleza está en la audacia.',
  collection: 'signature',
  price: 290,
  sizes: [30, 50, 100],
  concentration: 'edp',
  olfactoryFamily: 'citrus',
  images: [
    'https://images.unsplash.com/photo-1574634534894-89d7576c8259?w=1200&q=80',
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=1200&q=80',
  ],
  topNotes: ['Bergamota', 'Coco', 'Mandarina'],
  heartNotes: ['Jazmín', 'Tonka', 'Cardamomo'],
  baseNotes: ['Sándalo', 'Cedro', 'Almizcle blanco'],
  story: `El Mediterráneo tiene su propia gramática: luz que rebota en paredes blancas, agua turquesa que se mueve con pereza, y el aire cargado de sal y flores de azahar. Le Beau captura esa cadencia en su apertura — bergamota calabresa, coco translúcido y mandarina que estalla como sol a mediodía sobre la piel. Es el comienzo de algo inevitable.

En el corazón, el jazmín sambac aporta una sensualidad discreta pero inequívoca, mientras la tonka redondea los ángulos con su calidez suave y el cardamomo traza una línea especiada que mantiene el pulso vivo. No es una fragancia que pida ser descifrada — es una fragancia que se disfruta, con los ojos cerrados y el mar de fondo.

La base de sándalo cremoso, cedro luminoso y almizcle blanco ancla la composición en algo más íntimo, más permanente. Le Beau es para quienes entienden que la belleza verdadera no reside en la perfección, sino en la audacia de mostrarse exactamente como uno es.`,
  featured: false,
};

async function run() {
  console.log('\n▶ Le Beau → Sanity\n' + '─'.repeat(40));

  const imageRefs = [];
  for (const url of product.images) {
    try {
      const id = await uploadImage(url);
      imageRefs.push({ _type: 'image', _key: key(), asset: { _type: 'reference', _ref: id } });
      console.log(`  ✓ Asset: ${id}`);
    } catch (e) {
      console.warn(`  ✗ Imagen omitida: ${e.message}`);
    }
  }

  const res = await fetch(`${BASE_URL}/data/mutate/${DATASET}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mutations: [{
        createOrReplace: {
          _id: 'product-le-beau',
          _type: 'product',
          name: product.name,
          slug: { _type: 'slug', current: product.slug },
          tagline: product.tagline,
          collection: product.collection,
          price: product.price,
          sizes: product.sizes,
          concentration: product.concentration,
          olfactoryFamily: product.olfactoryFamily,
          images: imageRefs,
          topNotes: product.topNotes,
          heartNotes: product.heartNotes,
          baseNotes: product.baseNotes,
          story: toPortableText(product.story),
          featured: product.featured,
        },
      }],
    }),
  });

  if (!res.ok) throw new Error(await res.text());
  const result = await res.json();
  const status = result.results?.[0]?.operation ?? 'ok';
  console.log(`\n✅ Le Beau creado en Sanity (${status})\n`);
}

run().catch(e => { console.error('\n❌', e.message); process.exit(1); });
