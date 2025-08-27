export const teamMember = {
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Job Title/Role',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'bio',
      title: 'Biography',
      type: 'text',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'detailedBio',
      title: 'Detailed Biography',
      type: 'array',
      of: [
        {
          type: 'block',
        },
      ],
    },
    {
      name: 'photo',
      title: 'Profile Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'skills',
      title: 'Skills & Specializations',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'certifications',
      title: 'Certifications & Qualifications',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'experience',
      title: 'Years of Experience',
      type: 'number',
    },
    {
      name: 'specialties',
      title: 'Areas of Specialization',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'education',
      title: 'Education & Training',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'projects',
      title: 'Notable Projects',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'project' }],
        },
      ],
    },
    {
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      fields: [
        {
          name: 'linkedin',
          title: 'LinkedIn Profile',
          type: 'url',
        },
        {
          name: 'instagram',
          title: 'Instagram Profile',
          type: 'url',
        },
        {
          name: 'twitter',
          title: 'Twitter Profile',
          type: 'url',
        },
      ],
    },
    {
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      fields: [
        {
          name: 'email',
          title: 'Email Address',
          type: 'email',
        },
        {
          name: 'phone',
          title: 'Phone Number',
          type: 'string',
        },
      ],
    },
    {
      name: 'funFacts',
      title: 'Fun Facts & Personal Details',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
    {
      name: 'featured',
      title: 'Featured Team Member',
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
      name: 'isActive',
      title: 'Active Team Member',
      type: 'boolean',
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'photo',
    },
  },
}
