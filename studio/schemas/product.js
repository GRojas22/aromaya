export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: Rule => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      description: 'Short editorial phrase shown on cards',
    },
    {
      name: 'collection',
      title: 'Collection',
      type: 'string',
      options: {
        list: [
          { title: 'Nuit Absolue', value: 'nuit-absolue' },
          { title: 'Lumière Dorée', value: 'lumiere-doree' },
          { title: 'Terres Rares', value: 'terres-rares' },
          { title: 'Signature', value: 'signature' },
        ],
      },
    },
    {
      name: 'price',
      title: 'Price (USD)',
      type: 'number',
      validation: Rule => Rule.required().min(0),
    },
    {
      name: 'sizes',
      title: 'Available Sizes (ml)',
      type: 'array',
      of: [{ type: 'number' }],
      options: {
        list: [
          { title: '30ml', value: 30 },
          { title: '50ml', value: 50 },
          { title: '100ml', value: 100 },
        ],
      },
    },
    {
      name: 'concentration',
      title: 'Concentration',
      type: 'string',
      options: {
        list: [
          { title: 'Extrait de Parfum', value: 'extrait' },
          { title: 'Eau de Parfum', value: 'edp' },
          { title: 'Pure Oil', value: 'pure-oil' },
          { title: 'Cologne Intense', value: 'cologne-intense' },
        ],
      },
    },
    {
      name: 'olfactoryFamily',
      title: 'Olfactory Family',
      type: 'string',
      options: {
        list: [
          { title: 'Woody', value: 'woody' },
          { title: 'Floral', value: 'floral' },
          { title: 'Citrus', value: 'citrus' },
          { title: 'Oriental', value: 'oriental' },
        ],
      },
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Alt text', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'topNotes',
      title: 'Top Notes',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'First impression — 15–30 minutes',
    },
    {
      name: 'heartNotes',
      title: 'Heart Notes',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'The soul of the fragrance — 30 min to 4 hours',
    },
    {
      name: 'baseNotes',
      title: 'Base Notes',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'The lasting impression — 4+ hours',
    },
    {
      name: 'story',
      title: 'Story',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Long editorial text about the fragrance',
    },
    {
      name: 'featured',
      title: 'Featured on Home',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'collection',
      media: 'images.0',
    },
  },
};
