/**
 * Seed: Sauvage — un solo producto.
 * Run: node seed-sauvage.mjs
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
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': r.headers.get('content-type') || 'image/jpeg' },
    body: buf,
  });
  if (!up.ok) throw new Error(await up.text());
  const { document: doc } = await up.json();
  return doc._id;
}

const product = {
  name: 'Sauvage',
  slug: 'sauvage',
  tagline: 'Salvaje por naturaleza, refinado por elección.',
  collection: 'signature',
  price: 350,
  sizes: [30, 50, 100],
  concentration: 'edp',
  olfactoryFamily: 'woody',
  images: [
    'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1200&q=80',
    'https://images.unsplash.com/photo-1509909756405-be0199881695?w=1200&q=80',
  ],
  topNotes: ['Bergamota', 'Pimienta de Sichuan', 'Pomelo'],
  heartNotes: ['Lavanda', 'Pimienta rosa', 'Geranio'],
  baseNotes: ['Ambroxan', 'Cedro', 'Vainilla'],
  story: `En el momento exacto en que el horizonte se incendia y el desierto exhala el calor acumulado de un día entero, algo primitivo despierta. Sauvage nació de ese instante — de la tensión entre la vastedad salvaje y la quietud de quien conoce su propio poder. Es la fragancia del hombre que no necesita explicarse.

La apertura es una tormenta controlada: bergamota siciliana que estalla como luz sobre arena caliente, atravesada por el filo eléctrico de la pimienta de Sichuan. El pomelo añade un destello de frescura animal, efímero y preciso como el primer aliento antes del alba. En el corazón, la lavanda provenzal y el geranio construyen una arquitectura botánica de complejidad inesperada — salvaje en su esencia, pero impecable en su forma.

La base es donde Sauvage revela su verdadera naturaleza: el ambroxan — ese mineral marino que la piel transforma en algo único e irrepetible — anclado por cedro del Atlas y una vainilla oscura que no endulza, sino que profundiza. Es una firma que permanece horas después, recordatorio silencioso de una presencia que no pide permiso para ser recordada.`,
  featured: true,
};

async function run() {
  console.log('\n▶ Sauvage → Sanity\n' + '─'.repeat(40));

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

  const mutation = {
    createOrReplace: {
      _id: 'product-sauvage',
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
  };

  const res = await fetch(`${BASE_URL}/data/mutate/${DATASET}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations: [mutation] }),
  });

  if (!res.ok) throw new Error(await res.text());
  const result = await res.json();
  console.log(`\n✅ Documento creado: ${result.results?.[0]?.id}\n`);
}

run().catch(e => { console.error('\n❌', e.message); process.exit(1); });
