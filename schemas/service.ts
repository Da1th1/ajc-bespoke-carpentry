export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Short Description',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'longDescription',
      title: 'Detailed Description',
      type: 'array',
      of: [
        {
          type: 'block',
        },
      ],
    },
    {
      name: 'category',
      title: 'Service Category',
      type: 'string',
      options: {
        list: [
          { title: 'Fitted Wardrobes', value: 'fitted-wardrobes' },
          { title: 'Alcove Units', value: 'alcove-units' },
          { title: 'Kitchens', value: 'kitchens' },
          { title: 'Custom Woodwork', value: 'custom-woodwork' },
          { title: 'Joinery', value: 'joinery' },
          { title: 'Renovations', value: 'renovations' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'gallery',
      title: 'Service Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'features',
      title: 'Service Features',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'materials',
      title: 'Materials Used',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'process',
      title: 'Process Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'step',
              title: 'Step Number',
              type: 'number',
            },
            {
              name: 'title',
              title: 'Step Title',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Step Description',
              type: 'text',
            },
            {
              name: 'icon',
              title: 'Step Icon',
              type: 'string',
              description: 'Icon name for display (e.g., hammer, ruler, check)',
            },
          ],
        },
      ],
    },
    {
      name: 'pricing',
      title: 'Pricing Information',
      type: 'object',
      fields: [
        {
          name: 'startingPrice',
          title: 'Starting Price',
          type: 'string',
        },
        {
          name: 'priceRange',
          title: 'Price Range',
          type: 'string',
        },
        {
          name: 'pricingNotes',
          title: 'Pricing Notes',
          type: 'text',
        },
        {
          name: 'pricingFactors',
          title: 'Pricing Factors',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Factors that affect pricing (e.g., size, materials, complexity)',
        },
      ],
    },
    {
      name: 'duration',
      title: 'Typical Duration',
      type: 'string',
    },
    {
      name: 'warranty',
      title: 'Warranty Information',
      type: 'text',
    },
    {
      name: 'serviceAreas',
      title: 'Service Areas',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Geographic areas where this service is offered',
    },
    {
      name: 'certifications',
      title: 'Certifications & Standards',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Relevant certifications or industry standards',
    },
    {
      name: 'relatedServices',
      title: 'Related Services',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
        },
      ],
      description: 'Other services that complement this one',
    },
    {
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
            },
          ],
        },
      ],
    },
    {
      name: 'isActive',
      title: 'Service Active',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
        },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{ type: 'string' }],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      media: 'featuredImage',
    },
    prepare(selection: any) {
      const { title, category, media } = selection
      return {
        title,
        subtitle: category,
        media,
      }
    },
  },
}
