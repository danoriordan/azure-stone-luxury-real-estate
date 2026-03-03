import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getAllLocations,
  getAllServiceSlugs,
  getPagesByService,
  getServiceBySlug,
} from '@/lib/data'

interface PageProps {
  params: Promise<{ serviceSlug: string }>
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((serviceSlug) => ({
    serviceSlug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { serviceSlug } = await params
  const service = getServiceBySlug(serviceSlug)

  if (!service) {
    return { title: 'Service Not Found | Azure & Stone' }
  }

  const pageCount = getPagesByService(service.slug).length

  return {
    title: `${service.name} in ${pageCount} French Riviera Locations | Azure & Stone`,
    description: service.shortDescription,
    keywords: [
      service.name.toLowerCase(),
      'french riviera real estate service',
      'azure and stone',
      service.targetClient.toLowerCase(),
    ].join(', '),
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { serviceSlug } = await params
  const service = getServiceBySlug(serviceSlug)

  if (!service) {
    notFound()
  }

  const allLocations = getAllLocations()
  const locationLookup = new Map(allLocations.map((location) => [location.slug, location]))
  const servicePages = getPagesByService(service.slug)

  const locationEntries = servicePages
    .map((page) => ({
      page,
      location: locationLookup.get(page.locationSlug),
    }))
    .sort((a, b) => a.page.location.localeCompare(b.page.location))

  return (
    <div className="min-h-screen">
      <section className="relative py-28 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <p className="text-sm uppercase tracking-widest text-gold font-semibold mb-3">
            Service Overview
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-5">{service.name}</h1>
          <p className="text-lg text-stone-light max-w-3xl mx-auto">{service.shortDescription}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Available Across {locationEntries.length} Locations
            </h2>
            <p className="text-gray-600">
              Explore this service by location to view dedicated market insights and tailored guidance.
            </p>
          </div>

          {locationEntries.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-600">
              No location-specific pages are currently published for this service.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locationEntries.map(({ page, location }) => (
                <div
                  key={page.id}
                  className="border border-gray-200 rounded-xl p-6 hover:border-azure hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-xl font-heading font-bold">{page.location}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-azure/10 text-azure uppercase tracking-wide font-semibold">
                      {location?.luxuryAppeal || 'Premium'}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-5 line-clamp-2">
                    {location?.description || page.introduction.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/${page.id}`}
                      className="text-azure font-semibold inline-flex items-center gap-2 hover:text-azure-light transition-colors"
                    >
                      View {service.name}
                      <i className="fas fa-arrow-right"></i>
                    </Link>
                    <Link
                      href={`/locations/${page.locationSlug}`}
                      className="text-gray-600 hover:text-azure transition-colors"
                    >
                      Location Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Schedule Private Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
