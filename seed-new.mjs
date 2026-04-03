/**
 * Seed script: 3 nuevos perfumes Aromaya.
 * Run with: node seed-new.mjs
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
try {
  const envContent = readFileSync(join(__dirname, '.env'), 'utf-8');
  for (const line of envContent.split('\n')) {
    const [key, ...rest] = line.split('=');
    if (key && rest.length) process.env[key.trim()] = rest.join('=').trim();
  }
} catch { /* usar process.env */ }

const TOKEN      = process.env.SANITY_API_TOKEN;
const PROJECT_ID = process.env.PUBLIC_SANITY_PROJECT_ID || 'qndudaz1';
const DATASET    = process.env.PUBLIC_SANITY_DATASET    || 'production';
const BASE_URL   = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01`;

if (!TOKEN) { console.error('ERROR: SANITY_API_TOKEN no definido'); process.exit(1); }

// ─── Nuevos productos ─────────────────────────────────────────────────────────

const newProducts = [
  {
    name: 'Nuit Dorée',
    slug: 'nuit-doree',
    tagline: 'Cuando cae el sol, comienza la verdadera seducción.',
    collection: 'nuit-absolue',
    price: 320,
    sizes: [30, 50, 100],
    concentration: 'extrait',
    olfactoryFamily: 'oriental',
    images: [
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&q=80',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1200&q=80',
    ],
    topNotes: ['Bergamot', 'Persian Saffron', 'Pink Pepper'],
    heartNotes: ['Damascus Rose', 'Pure Oud', 'Jasmine Absolute'],
    baseNotes: ['Ancient Amber', 'Silk Musk', 'Madagascar Vanilla', 'Sandalwood'],
    story: `La oscuridad es el telón y el oro su luz. Nuit Dorée nació en el umbral entre el crepúsculo y la medianoche, cuando el aire aún guarda el calor del día y promete los secretos de la noche. Su apertura es una llamarada suave: bergamota brillante entrelazada con el hilo carmesí del azafrán persa — una invitación imposible de rechazar.\n\nEn el corazón, la rosa de Damasco florece sobre un lecho de oud puro, esa madera sagrada que el tiempo ha convertido en leyenda. Es la fragancia de una velada que no termina, de una promesa susurrada al oído, de esas noches que se quedan tatuadas en la memoria como una cicatriz de seda.\n\nEl fondo es un abrazo lento: ámbar antiguo, almizcle de seda y vainilla de Madagascar que se funden con la piel como si siempre hubieran pertenecido a ella. Nuit Dorée no se lleva — se convierte.`,
    featured: false,
  },
  {
    name: 'Fleur Sauvage',
    slug: 'fleur-sauvage',
    tagline: 'Silvestre, libre, inolvidable.',
    collection: 'terres-rares',
    price: 265,
    sizes: [30, 50, 100],
    concentration: 'edp',
    olfactoryFamily: 'floral',
    images: [
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&q=80',
      'https://images.unsplash.com/photo-1490750967868-88df5691cc87?w=1200&q=80',
    ],
    topNotes: ['Pink Peony', 'Golden Pear', 'Bergamot'],
    heartNotes: ['Jasmine Sambac', 'Magnolia', 'Lily of the Valley'],
    baseNotes: ['White Cedarwood', 'Sandalwood', 'Warm Musk'],
    story: `No creció en jardines cultivados ni fue tocada por manos que la domesticaran. Fleur Sauvage es la flor que encontró su camino a través de la piedra, que abrió sus pétalos sin pedir permiso al viento ni al cielo. Hay en ella una fuerza que ningún invernadero podría contener.\n\nSu apertura es una explosión de vida: peonía rosada y pera madura que estallan como la primera mañana de primavera. En el corazón, el jazmín sambac y la magnolia danzan en una coreografía salvaje y delicada a la vez — esa contradicción perfecta que define todo lo verdaderamente hermoso.\n\nEl sándalo y el cedro blanco en la base anclan toda esa exuberancia floral con una calidez mineral, como raíces que se aferran a la tierra. Fleur Sauvage es para quienes saben que la libertad y la elegancia no son opuestos — son la misma cosa.`,
    featured: false,
  },
  {
    name: 'Terra Oscura',
    slug: 'terra-oscura',
    tagline: 'La esencia de la tierra después de la lluvia.',
    collection: 'terres-rares',
    price: 295,
    sizes: [50, 100],
    concentration: 'cologne-intense',
    olfactoryFamily: 'woody',
    images: [
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80',
      'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=1200&q=80',
    ],
    topNotes: ['Black Pepper', 'Green Cardamom', 'Bergamot'],
    heartNotes: ['Haitian Vetiver', 'Indonesian Patchouli', 'Smoked Birch'],
    baseNotes: ['Aged Leather', 'Oak Moss', 'Virginia Tobacco', 'Dark Amber'],
    story: `Hay un momento exacto después de la lluvia en que la tierra respira. El suelo húmedo libera sus aromas más primitivos, más honestos: la pimienta negra que arde en la garganta, el cardamomo verde que calienta desde adentro. Eso es Terra Oscura en su primera declaración — sin preámbulos, sin concesiones.\n\nEn el corazón, el vetiver haitiano y el patchouli de Indonesia construyen una arquitectura densa y oscura, como un bosque centenario cuya sombra nunca cede por completo. El abedul ahumado añade una dimensión casi mineral, casi animal — el recuerdo de un fuego apagado hace horas.\n\nLa base de cuero envejecido, musgo de roble y tabaco virginia es un manifiesto: Terra Oscura es para quienes prefieren las preguntas difíciles a las respuestas fáciles. Para los que eligen la profundidad sobre la comodidad, la verdad sobre el adorno.`,
    featured: false,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function key() { return Math.random().toString(36).slice(2, 10); }

function toPortableText(text) {
  return text.split('\n\n').filter(Boolean).map(para => ({
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text: para.trim(), marks: [] }],
  }));
}

async function uploadImageFromUrl(url) {
  console.log(`    Descargando: ${url.slice(0, 70)}...`);
  const imgRes = await fetch(url);
  if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
  const buffer = await imgRes.arrayBuffer();
  const contentType = imgRes.headers.get('content-type') || 'image/jpeg';

  const uploadRes = await fetch(`${BASE_URL}/assets/images/${DATASET}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': contentType },
    body: buffer,
  });

  if (!uploadRes.ok) throw new Error(`Upload error: ${await uploadRes.text()}`);
  const data = await uploadRes.json();
  return data.document._id;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
  console.log(`\nNuevos perfumes → Sanity (${PROJECT_ID}/${DATASET})\n${'─'.repeat(50)}`);

  const mutations = [];

  for (const p of newProducts) {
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
        console.warn(`    ✗ Imagen omitida: ${err.message}`);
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

  console.log(`\n${'─'.repeat(50)}\nEnviando ${mutations.length} mutaciones...`);

  const res = await fetch(`${BASE_URL}/data/mutate/${DATASET}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) throw new Error(`Mutations fallidas: ${await res.text()}`);

  const result = await res.json();
  console.log(`\n✅ ${result.results?.length ?? 0} documentos creados/actualizados\n`);
}

seed().catch(err => { console.error('\n❌', err.message); process.exit(1); });
