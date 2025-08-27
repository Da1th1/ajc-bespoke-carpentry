import { Metadata } from 'next'
import { GalleryHero } from '@/components/sections/gallery-hero'
import { ProjectGallery } from '@/components/sections/project-gallery'
import { GalleryFilters } from '@/components/sections/gallery-filters'

export const metadata: Metadata = {
  title: 'Project Gallery - AJC Bespoke Carpentry',
  description: 'Browse our portfolio of completed bespoke carpentry projects including fitted wardrobes, alcove units, kitchens, and custom woodwork installations.',
  openGraph: {
    title: 'Project Gallery - AJC Bespoke Carpentry',
    description: 'Browse our portfolio of completed bespoke carpentry projects including fitted wardrobes, alcove units, kitchens, and custom woodwork installations.',
  },
}

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryFilters />
      <ProjectGallery />
    </>
  )
}
