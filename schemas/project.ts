export const project = {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Project Title',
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
      title: 'Project Description',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'detailedDescription',
      title: 'Detailed Description',
      type: 'array',
      of: [
        {
          type: 'block',
        },
      ],
    },
    {
      name: 'client',
      title: 'Client Name',
      type: 'string',
    },
    {
      name: 'location',
      title: 'Project Location',
      type: 'string',
    },
    {
      name: 'services',
      title: 'Services Used',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'service' }],
        },
      ],
    },
    {
      name: 'category',
      title: 'Project Category',
      type: 'string',
      options: {
        list: [
          { title: 'Fitted Wardrobes', value: 'fitted-wardrobes' },
          { title: 'Alcove Units', value: 'alcove-units' },
          { title: 'Kitchens', value: 'kitchens' },
          { title: 'Custom Woodwork', value: 'custom-woodwork' },
          { title: 'Joinery', value: 'joinery' },
          { title: 'Renovations', value: 'renovations' },
          { title: 'Commercial', value: 'commercial' },
        ],
      },
    },
    {
      name: 'status',
      title: 'Project Status',
      type: 'string',
      options: {
        list: [
          { title: 'Planning', value: 'planning' },
          { title: 'In Progress', value: 'in-progress' },
          { title: 'Completed', value: 'completed' },
          { title: 'On Hold', value: 'on-hold' },
        ],
      },
      initialValue: 'completed',
    },
    {
      name: 'difficulty',
      title: 'Project Difficulty',
      type: 'string',
      options: {
        list: [
          { title: 'Simple', value: 'simple' },
          { title: 'Moderate', value: 'moderate' },
          { title: 'Complex', value: 'complex' },
          { title: 'Expert', value: 'expert' },
        ],
      },
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'gallery',
      title: 'Project Gallery',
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
            {
              name: 'order',
              title: 'Display Order',
              type: 'number',
              initialValue: 0,
            },
          ],
        },
      ],
    },
    {
      name: 'beforeAfter',
      title: 'Before & After Images',
      type: 'object',
      fields: [
        {
          name: 'beforeImage',
          title: 'Before Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
        {
          name: 'afterImage',
          title: 'After Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
        {
          name: 'beforeCaption',
          title: 'Before Caption',
          type: 'string',
        },
        {
          name: 'afterCaption',
          title: 'After Caption',
          type: 'string',
        },
      ],
    },
    {
      name: 'projectDetails',
      title: 'Project Details',
      type: 'object',
      fields: [
        {
          name: 'startDate',
          title: 'Start Date',
          type: 'date',
        },
        {
          name: 'completionDate',
          title: 'Completion Date',
          type: 'date',
        },
        {
          name: 'duration',
          title: 'Project Duration',
          type: 'string',
        },
        {
          name: 'budget',
          title: 'Project Budget',
          type: 'string',
        },
        {
          name: 'teamSize',
          title: 'Team Size',
          type: 'number',
        },
        {
          name: 'squareFootage',
          title: 'Square Footage',
          type: 'string',
          description: 'Size of the area worked on',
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
      name: 'challenges',
      title: 'Project Challenges',
      type: 'text',
    },
    {
      name: 'solutions',
      title: 'Solutions Implemented',
      type: 'text',
    },
    {
      name: 'testimonial',
      title: 'Client Testimonial',
      type: 'reference',
      to: [{ type: 'testimonial' }],
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'socialSharing',
      title: 'Social Sharing',
      type: 'object',
      fields: [
        {
          name: 'allowSharing',
          title: 'Allow Social Sharing',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'socialTitle',
          title: 'Social Media Title',
          type: 'string',
          description: 'Custom title for social media sharing',
        },
        {
          name: 'socialDescription',
          title: 'Social Media Description',
          type: 'text',
          description: 'Custom description for social media sharing',
        },
        {
          name: 'socialImage',
          title: 'Social Media Image',
          type: 'image',
          description: 'Custom image for social media sharing',
        },
      ],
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
      client: 'client',
      media: 'featuredImage',
    },
    prepare(selection: any) {
      const { title, category, client, media } = selection
      return {
        title,
        subtitle: `${category}${client ? ` - ${client}` : ''}`,
        media,
      }
    },
  },
}
