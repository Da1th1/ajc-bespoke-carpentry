export const contactPage = {
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      fields: [
        {
          name: 'headline',
          title: 'Main Headline',
          type: 'string',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'subheadline',
          title: 'Subheadline',
          type: 'text',
        },
        {
          name: 'backgroundImage',
          title: 'Background Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    },
    {
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Section Title',
          type: 'string',
        },
        {
          name: 'description',
          title: 'Section Description',
          type: 'text',
        },
        {
          name: 'phone',
          title: 'Phone Number',
          type: 'string',
        },
        {
          name: 'email',
          title: 'Email Address',
          type: 'email',
        },
        {
          name: 'address',
          title: 'Office Address',
          type: 'text',
        },
        {
          name: 'emergencyContact',
          title: 'Emergency Contact',
          type: 'string',
        },
      ],
    },
    {
      name: 'officeHours',
      title: 'Office Hours',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Section Title',
          type: 'string',
        },
        {
          name: 'hours',
          title: 'Business Hours',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'day',
                  title: 'Day',
                  type: 'string',
                  options: {
                    list: [
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                      'Sunday',
                    ],
                  },
                },
                {
                  name: 'open',
                  title: 'Opening Time',
                  type: 'string',
                },
                {
                  name: 'close',
                  title: 'Closing Time',
                  type: 'string',
                },
                {
                  name: 'closed',
                  title: 'Closed',
                  type: 'boolean',
                  initialValue: false,
                },
              ],
            },
          ],
        },
        {
          name: 'notes',
          title: 'Additional Notes',
          type: 'text',
        },
      ],
    },
    {
      name: 'serviceAreas',
      title: 'Service Areas',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Section Title',
          type: 'string',
        },
        {
          name: 'areas',
          title: 'Service Areas',
          type: 'array',
          of: [
            {
              type: 'string',
            },
          ],
        },
        {
          name: 'coverageMap',
          title: 'Coverage Map Image',
          type: 'image',
        },
      ],
    },
    {
      name: 'contactForm',
      title: 'Contact Form Settings',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Form Title',
          type: 'string',
        },
        {
          name: 'description',
          title: 'Form Description',
          type: 'text',
        },
        {
          name: 'requiredFields',
          title: 'Required Fields',
          type: 'array',
          of: [
            {
              type: 'string',
              options: {
                list: [
                  'name',
                  'email',
                  'phone',
                  'service',
                  'message',
                ],
              },
            },
          ],
        },
        {
          name: 'successMessage',
          title: 'Success Message',
          type: 'text',
        },
        {
          name: 'errorMessage',
          title: 'Error Message',
          type: 'text',
        },
      ],
    },
    {
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Section Title',
          type: 'string',
        },
        {
          name: 'platforms',
          title: 'Social Media Platforms',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'platform',
                  title: 'Platform Name',
                  type: 'string',
                  options: {
                    list: [
                      'Facebook',
                      'Instagram',
                      'Twitter',
                      'LinkedIn',
                      'YouTube',
                      'Pinterest',
                    ],
                  },
                },
                {
                  name: 'url',
                  title: 'Profile URL',
                  type: 'url',
                },
                {
                  name: 'icon',
                  title: 'Platform Icon',
                  type: 'string',
                },
              ],
            },
          ],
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
}
