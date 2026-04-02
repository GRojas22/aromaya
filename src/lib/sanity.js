import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset:   import.meta.env.PUBLIC_SANITY_DATASET   || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

// ─── Queries ─────────────────────────────────────────────────────────────────

export const ALL_PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc) {
  _id, name, slug, tagline, collection, price,
  sizes, concentration, olfactoryFamily,
  "image": images[0].asset->url,
  topNotes, heartNotes, baseNotes, featured
}`;

export const FEATURED_PRODUCTS_QUERY = `*[_type == "product" && featured == true][0..2] {
  _id, name, slug, tagline, collection, price,
  "image": images[0].asset->url,
  olfactoryFamily
}`;

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  _id, name, slug, tagline, collection, price,
  sizes, concentration, olfactoryFamily,
  "images": images[].asset->url,
  topNotes, heartNotes, baseNotes, story
}`;
