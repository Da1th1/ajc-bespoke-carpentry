export const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    {
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'clientLocation',
      title: 'Client Location',
      type: 'string',
    },
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      options: {
        list: [
          { title: '5 Stars', value: 5 },
          { title: '4 Stars', value: 4 },
          { title: '3 Stars', value: 3 },
          { title: '2 Stars', value: 2 },
          { title: '1 Star', value: 1 },
        ],
      },
      validation: (Rule: any) => Rule.required().min(1).max(5),
    },
    {
      name: 'testimonial',
      title: 'Testimonial Text',
      type: 'text',
      validation: (Rule: any) => Rule.required().min(10),
    },
    {
      name: 'detailedTestimonial',
      title: 'Detailed Testimonial',
      type: 'array',
      of: [
        {
          type: 'block',
        },
      ],
    },
    {
      name: 'project',
      title: 'Related Project',
      type: 'reference',
      to: [{ type: 'project' }],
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
      name: 'clientImage',
      title: 'Client Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'projectImages',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    },
    {
      name: 'completionDate',
      title: 'Project Completion Date',
      type: 'date',
    },
    {
      name: 'featured',
      title: 'Featured Testimonial',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'verified',
      title: 'Verified Customer',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'socialProof',
      title: 'Social Proof',
      type: 'object',
      fields: [
        {
          name: 'googleReview',
          title: 'Google Review Link',
          type: 'url',
        },
        {
          name: 'trustpilotReview',
          title: 'Trustpilot Review Link',
          type: 'url',
        },
        {
          name: 'facebookReview',
          title: 'Facebook Review Link',
          type: 'url',
        },
      ],
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: 'clientName',
      rating: 'rating',
      testimonial: 'testimonial',
      media: 'clientImage',
    },
    prepare(selection: any) {
      const { title, rating, testimonial, media } = selection
      const stars = '⭐'.repeat(rating)
      return {
        title,
        subtitle: `${stars} - ${testimonial?.slice(0, 50)}...`,
        media,
      }
    },
  },
}
