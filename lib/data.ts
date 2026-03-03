import fs from 'fs'
import path from 'path'

export interface ServicePage {
  id: string
  service: string
  serviceSlug: string
  location: string
  locationSlug: string
  serviceNiche: string
  businessName: string
  seo: {
    pageTitle: string
    metaDescription: string
    keywords: string[]
    localKeywords: string[]
    ogImage: string
    schema: string
  }
  hero: {
    headline: string
    subheadline: string
    backgroundImage: {
      url: string
      alt: string
      caption: string
    }
    ctaPrimary: string
    ctaSecondary: string
  }
  introduction: {
    heading: string
    description: string
    shortDescription: string
  }
  benefits?: any
  process?: any
  expertise?: any
  locationInsights?: any
  testimonials?: any[]
  faq?: any
  relatedServices?: any[]
  gallery?: any
  callToAction?: any
  metadata?: any
}

export interface Location {
  id: string
  name: string
  type: string
  slug: string
  isCore: boolean
  description: string
  highlights: string[]
  propertyTypes: string[]
  distanceFromCannes?: string
  distanceFromNiceAirport?: string
  luxuryAppeal: string
  coordinates?: {
    latitude: number
    longitude: number
  }
  population?: number
  keyFeatures: string[]
}

export interface Service {
  name: string
  slug: string
  category: string
  shortDescription: string
  icon: string
  targetClient: string
}

// Get all service pages
export function getAllServicePages(): ServicePage[] {
  const pagesDirectory = path.join(process.cwd(), 'pages')
  const filenames = fs.readdirSync(pagesDirectory)

  const pages = filenames
    .filter(filename => filename.endsWith('.json'))
    .map(filename => {
      const filePath = path.join(pagesDirectory, filename)
      const fileContents = fs.readFileSync(filePath, 'utf8')
      return JSON.parse(fileContents) as ServicePage
    })

  return pages
}

// Get a single service page by slug
export function getServicePageBySlug(slug: string): ServicePage | null {
  try {
    const filePath = path.join(process.cwd(), 'pages', `${slug}.json`)
    const fileContents = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(fileContents) as ServicePage
  } catch {
    return null
  }
}

// Get all unique services
export function getAllServices(): Service[] {
  const schemaPath = path.join(process.cwd(), 'service-schema-template.json')
  const schemaContent = fs.readFileSync(schemaPath, 'utf8')
  const schema = JSON.parse(schemaContent)
  return schema.services || []
}

// Get a single service by slug
export function getServiceBySlug(serviceSlug: string): Service | null {
  const services = getAllServices()
  return services.find(service => service.slug === serviceSlug) || null
}

// Get all locations
export function getAllLocations(): Location[] {
  const locationsPath = path.join(process.cwd(), 'locations.json')
  const locationsContent = fs.readFileSync(locationsPath, 'utf8')
  const locationsData = JSON.parse(locationsContent)
  return locationsData.locations || []
}

// Get a single location by slug
export function getLocationBySlug(locationSlug: string): Location | null {
  const locations = getAllLocations()
  return locations.find(location => location.slug === locationSlug) || null
}

// Get business profile
export function getBusinessProfile() {
  const profilePath = path.join(process.cwd(), 'business-profile.json')
  const profileContent = fs.readFileSync(profilePath, 'utf8')
  return JSON.parse(profileContent)
}

// Get pages by service slug
export function getPagesByService(serviceSlug: string): ServicePage[] {
  const allPages = getAllServicePages()
  return allPages.filter(page => page.serviceSlug === serviceSlug)
}

// Get pages by location slug
export function getPagesByLocation(locationSlug: string): ServicePage[] {
  const allPages = getAllServicePages()
  return allPages.filter(page => page.locationSlug === locationSlug)
}

// Get all unique service slugs
export function getAllServiceSlugs(): string[] {
  const services = getAllServices()
  return services.map(service => service.slug)
}

// Get all unique location slugs
export function getAllLocationSlugs(): string[] {
  const locations = getAllLocations()
  return locations.map(location => location.slug)
}

// Get all service page slugs for static generation
export function getAllServicePageSlugs(): string[] {
  const allPages = getAllServicePages()
  return allPages.map(page => page.id)
}
