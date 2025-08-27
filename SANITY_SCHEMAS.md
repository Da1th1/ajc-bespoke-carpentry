# 🎯 Sanity CMS Schemas Documentation

This document provides a comprehensive guide to all the Sanity schemas used in the AJC Bespoke Carpentry website.

## 📋 Schema Overview

The website uses the following content types:

1. **Service** - Individual service offerings
2. **Project** - Portfolio projects and gallery items
3. **Category** - Service and project categories
4. **Portfolio Collection** - Grouped project collections
5. **Testimonial** - Customer reviews and feedback
6. **Team Member** - Staff profiles and information
7. **Home Page** - Homepage content management
8. **About Page** - About page content
9. **Contact Page** - Contact information and settings

---

## 🔧 Service Schema

**Purpose**: Manage individual service offerings with detailed information.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `title` | String | Service name | ✅ |
| `slug` | Slug | URL-friendly identifier | ✅ |
| `description` | Text | Short service description | ✅ |
| `longDescription` | Block Content | Detailed service description | ❌ |
| `category` | String | Service category (dropdown) | ✅ |
| `featuredImage` | Image | Main service image | ❌ |
| `gallery` | Image Array | Additional service images | ❌ |
| `features` | String Array | List of service features | ❌ |
| `materials` | String Array | Materials used | ❌ |
| `process` | Object Array | Step-by-step process | ❌ |
| `pricing` | Object | Pricing information | ❌ |
| `duration` | String | Typical project duration | ❌ |
| `warranty` | Text | Warranty details | ❌ |
| `serviceAreas` | String Array | Geographic coverage | ❌ |
| `certifications` | String Array | Industry certifications | ❌ |
| `relatedServices` | Reference Array | Related services | ❌ |
| `faqs` | Object Array | Frequently asked questions | ❌ |

### Category Options
- Fitted Wardrobes
- Alcove Units
- Kitchens
- Custom Woodwork
- Joinery
- Renovations

### Example Usage
```javascript
// Create a new service
{
  title: "Custom Fitted Wardrobe",
  slug: "custom-fitted-wardrobe",
  category: "fitted-wardrobes",
  description: "Bespoke fitted wardrobes tailored to your space",
  features: ["Space optimization", "Custom shelving", "Integrated lighting"],
  startingPrice: "From £2,500",
  duration: "2-4 weeks"
}
```

---

## 🖼️ Project Schema

**Purpose**: Manage portfolio projects and gallery items with rich content.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `title` | String | Project name | ✅ |
| `slug` | Slug | URL-friendly identifier | ✅ |
| `description` | Text | Project description | ✅ |
| `detailedDescription` | Block Content | Full project details | ❌ |
| `client` | String | Client name | ❌ |
| `location` | String | Project location | ❌ |
| `services` | Reference Array | Services used | ❌ |
| `category` | String | Project category | ❌ |
| `status` | String | Project status | ❌ |
| `difficulty` | String | Project complexity | ❌ |
| `featuredImage` | Image | Main project image | ✅ |
| `gallery` | Image Array | Project gallery | ❌ |
| `beforeAfter` | Object | Before/after comparison | ❌ |
| `projectDetails` | Object | Project metadata | ❌ |
| `materials` | String Array | Materials used | ❌ |
| `challenges` | Text | Project challenges | ❌ |
| `solutions` | Text | Solutions implemented | ❌ |
| `testimonial` | Reference | Client testimonial | ❌ |
| `featured` | Boolean | Featured project | ❌ |
| `tags` | String Array | Project tags | ❌ |
| `socialSharing` | Object | Social media settings | ❌ |

### Status Options
- Planning
- In Progress
- Completed
- On Hold

### Difficulty Options
- Simple
- Moderate
- Complex
- Expert

### Example Usage
```javascript
// Create a new project
{
  title: "Modern Kitchen Renovation",
  slug: "modern-kitchen-renovation",
  category: "kitchens",
  status: "completed",
  difficulty: "complex",
  client: "Smith Family",
  location: "Chelsea, London",
  budget: "£15,000",
  duration: "6 weeks"
}
```

---

## 🏷️ Category Schema

**Purpose**: Organize services and projects into logical groups.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `title` | String | Category name | ✅ |
| `slug` | Slug | URL-friendly identifier | ✅ |
| `description` | Text | Category description | ❌ |
| `icon` | String | Icon identifier | ❌ |
| `image` | Image | Category image | ❌ |
| `color` | String | Brand color (hex) | ❌ |
| `parentCategory` | Reference | Parent category | ❌ |
| `isActive` | Boolean | Category active | ❌ |
| `order` | Number | Display order | ❌ |

### Example Usage
```javascript
// Create a main category
{
  title: "Fitted Furniture",
  slug: "fitted-furniture",
  description: "Custom fitted furniture solutions",
  icon: "wardrobe",
  color: "#8B5A3C"
}

// Create a subcategory
{
  title: "Fitted Wardrobes",
  slug: "fitted-wardrobes",
  description: "Bespoke wardrobe solutions",
  parentCategory: { _ref: "fitted-furniture-id" },
  icon: "hanger",
  color: "#D4A574"
}
```

---

## 📚 Portfolio Collection Schema

**Purpose**: Group related projects into themed collections.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `title` | String | Collection name | ✅ |
| `slug` | Slug | URL-friendly identifier | ✅ |
| `description` | Text | Collection description | ❌ |
| `featuredImage` | Image | Collection image | ❌ |
| `projects` | Reference Array | Projects in collection | ✅ |
| `category` | Reference | Primary category | ❌ |
| `tags` | String Array | Collection tags | ❌ |
| `featured` | Boolean | Featured collection | ❌ |
| `isActive` | Boolean | Collection active | ❌ |

### Example Usage
```javascript
// Create a portfolio collection
{
  title: "Luxury Kitchen Projects",
  slug: "luxury-kitchen-projects",
  description: "Our finest kitchen renovation projects",
  projects: [
    { _ref: "project-1-id" },
    { _ref: "project-2-id" },
    { _ref: "project-3-id" }
  ],
  category: { _ref: "kitchens-category-id" },
  featured: true
}
```

---

## 💬 Testimonial Schema

**Purpose**: Manage customer reviews and feedback.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `clientName` | String | Client name | ✅ |
| `clientLocation` | String | Client location | ❌ |
| `rating` | Number | Star rating (1-5) | ❌ |
| `testimonial` | Text | Review text | ✅ |
| `detailedTestimonial` | Block Content | Extended review | ❌ |
| `project` | Reference | Related project | ❌ |
| `services` | Reference Array | Services used | ❌ |
| `clientImage` | Image | Client photo | ❌ |
| `projectImages` | Image Array | Project images | ❌ |
| `completionDate` | Date | Project completion | ❌ |
| `featured` | Boolean | Featured testimonial | ❌ |
| `verified` | Boolean | Verified customer | ❌ |

---

## 👥 Team Member Schema

**Purpose**: Manage staff profiles and team information.

### Key Fields

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `name` | String | Team member name | ✅ |
| `role` | String | Job title/role | ✅ |
| `bio` | Text | Short biography | ❌ |
| `detailedBio` | Block Content | Full biography | ❌ |
| `photo` | Image | Team member photo | ❌ |
| `skills` | String Array | Skills and expertise | ❌ |
| `certifications` | String Array | Professional certifications | ❌ |
| `experience` | String | Years of experience | ❌ |
| `specialties` | String Array | Areas of specialization | ❌ |
| `projects` | Reference Array | Related projects | ❌ |
| `socialMedia` | Object | Social media links | ❌ |
| `contact` | Object | Contact information | ❌ |

---

## 🏠 Page Schemas

### Home Page Schema
Manages homepage content including hero section, features, services overview, and testimonials.

### About Page Schema
Manages about page content including company story, values, and team information.

### Contact Page Schema
Manages contact page content including contact information, office hours, and service areas.

---

## 🚀 Getting Started with Sanity

### 1. Start Sanity Studio
```bash
npm run sanity
```

### 2. Create Your First Content
1. **Services**: Start with your main service offerings
2. **Categories**: Organize services into logical groups
3. **Projects**: Add your portfolio projects
4. **Team**: Add team member profiles
5. **Testimonials**: Add customer reviews

### 3. Content Management Tips

#### For Services:
- Use clear, descriptive titles
- Include detailed feature lists
- Add high-quality images
- Set realistic pricing ranges
- Include process steps

#### For Projects:
- Use before/after images when possible
- Write detailed project descriptions
- Tag projects appropriately
- Link to related services
- Include client testimonials

#### For Categories:
- Use consistent naming conventions
- Add descriptive icons
- Set appropriate colors
- Organize hierarchically if needed

### 4. Image Guidelines
- **Featured Images**: 1200x800px minimum
- **Gallery Images**: 800x600px minimum
- **Team Photos**: 400x400px square
- **Format**: JPG or PNG
- **Optimization**: Compress for web

### 5. SEO Best Practices
- Fill in all meta titles and descriptions
- Use relevant keywords
- Create descriptive slugs
- Add alt text to all images
- Link related content

---

## 🔗 Schema Relationships

```
Service ←→ Project (many-to-many)
Category ←→ Service (one-to-many)
Category ←→ Project (one-to-many)
Project ←→ Testimonial (one-to-one)
Portfolio Collection ←→ Project (many-to-many)
```

---

## 📱 Content Workflow

1. **Plan**: Determine what content you need
2. **Create**: Use Sanity Studio to create content
3. **Organize**: Group related content with categories
4. **Review**: Preview content before publishing
5. **Publish**: Make content live on your website
6. **Maintain**: Regularly update and refresh content

---

## 🆘 Troubleshooting

### Common Issues:
- **Images not displaying**: Check image uploads and references
- **Content not updating**: Clear browser cache and restart dev server
- **Schema errors**: Verify all required fields are filled
- **Performance issues**: Optimize images and reduce content size

### Need Help?
- Check Sanity documentation: https://www.sanity.io/docs
- Review schema validation rules
- Test content in development environment first

---

*This documentation is part of the AJC Bespoke Carpentry website project.*
