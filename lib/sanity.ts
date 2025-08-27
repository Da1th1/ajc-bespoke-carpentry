import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const config = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  apiVersion: '2023-05-03',
  useCdn: process.env.NODE_ENV === 'production',
}

export const sanityClient = createClient(config)

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}

// Homepage queries
export async function getHomePageData() {
  const query = `*[_type == "homePage"][0]{
    title,
    heroSection,
    featuresSection,
    servicesOverview,
    testimonialsSection,
    contactCTA,
    seo
  }`
  
  return await sanityClient.fetch(query)
}

// Services queries
export async function getAllServices() {
  const query = `*[_type == "service" && isActive == true] | order(order asc) {
    _id,
    title,
    slug,
    description,
    category,
    featuredImage,
    features,
    pricing,
    duration,
    order
  }`
  
  return await sanityClient.fetch(query)
}

export async function getServiceBySlug(slug: string) {
  const query = `*[_type == "service" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    description,
    longDescription,
    category,
    featuredImage,
    gallery,
    features,
    materials,
    process,
    pricing,
    duration,
    warranty
  }`
  
  return await sanityClient.fetch(query, { slug })
}

export async function getServicesByCategory(category: string) {
  const query = `*[_type == "service" && category == $category && isActive == true] | order(order asc) {
    _id,
    title,
    slug,
    description,
    featuredImage,
    pricing,
    duration
  }`
  
  return await sanityClient.fetch(query, { category })
}

// Projects queries
export async function getAllProjects() {
  const query = `*[_type == "project"] | order(order asc) {
    _id,
    title,
    slug,
    description,
    category,
    featuredImage,
    client,
    location,
    services[]->{title, slug},
    featured,
    order,
    tags
  }`
  
  return await sanityClient.fetch(query)
}

export async function getProjectBySlug(slug: string) {
  const query = `*[_type == "project" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    description,
    detailedDescription,
    category,
    featuredImage,
    gallery,
    client,
    location,
    services[]->{title, slug},
    beforeAfter,
    projectDetails,
    materials,
    challenges,
    solutions,
    testimonial->{clientName, testimonial, rating},
    tags
  }`
  
  return await sanityClient.fetch(query, { slug })
}

export async function getProjectsByCategory(category: string) {
  const query = `*[_type == "project" && category == $category] | order(order asc) {
    _id,
    title,
    slug,
    description,
    featuredImage,
    client,
    location,
    order
  }`
  
  return await sanityClient.fetch(query, { category })
}

export async function getFeaturedProjects() {
  const query = `*[_type == "project" && featured == true] | order(order asc) {
    _id,
    title,
    slug,
    description,
    category,
    featuredImage,
    client,
    location
  }`
  
  return await sanityClient.fetch(query)
}

// Testimonials queries
export async function getAllTestimonials() {
  const query = `*[_type == "testimonial" && isActive == true] | order(order asc) {
    _id,
    clientName,
    clientLocation,
    rating,
    testimonial,
    project->{title, slug},
    services[]->{title, slug},
    clientImage,
    featured,
    verified
  }`
  
  return await sanityClient.fetch(query)
}

export async function getFeaturedTestimonials() {
  const query = `*[_type == "testimonial" && featured == true && isActive == true] | order(order asc) {
    _id,
    clientName,
    clientLocation,
    rating,
    testimonial,
    project->{title, slug},
    clientImage,
    verified
  }`
  
  return await sanityClient.fetch(query)
}

// Team queries
export async function getAllTeamMembers() {
  const query = `*[_type == "teamMember" && isActive == true] | order(order asc) {
    _id,
    name,
    role,
    bio,
    photo,
    skills,
    experience,
    specialties,
    featured
  }`
  
  return await sanityClient.fetch(query)
}

export async function getFeaturedTeamMembers() {
  const query = `*[_type == "teamMember" && featured == true && isActive == true] | order(order asc) {
    _id,
    name,
    role,
    bio,
    photo,
    skills,
    experience
  }`
  
  return await sanityClient.fetch(query)
}

// About page queries
export async function getAboutPageData() {
  const query = `*[_type == "aboutPage"][0]{
    title,
    heroSection,
    companyStory,
    companyValues,
    teamSection,
    certifications,
    stats,
    seo
  }`
  
  return await sanityClient.fetch(query)
}

// Contact page queries
export async function getContactPageData() {
  const query = `*[_type == "contactPage"][0]{
    title,
    heroSection,
    contactInfo,
    officeHours,
    serviceAreas,
    contactForm,
    socialMedia,
    seo
  }`
  
  return await sanityClient.fetch(query)
}

// Utility function to get all slugs for static generation
export async function getAllSlugs(type: 'service' | 'project') {
  const query = `*[_type == $type]{
    slug
  }`
  
  return await sanityClient.fetch(query, { type })
}
