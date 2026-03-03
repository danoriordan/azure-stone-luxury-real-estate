import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getAllLocationSlugs,
  getAllServices,
  getLocationBySlug,
  getPagesByLocation,
} from '@/lib/data'

interface PageProps {
  params: Promise<{ locationSlug: string }>
}

export async function generateStaticParams() {
  return getAllLocationSlugs().map((locationSlug) => ({
    locationSlug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locationSlug } = await params
  const location = getLocationBySlug(locationSlug)

  if (!location) {
    return { title: 'Location Not Found | Azure & Stone' }
  }

  const serviceCount = getPagesByLocation(location.slug).length

  return {
    title: `${serviceCount} Luxury Services in ${location.name} | Azure & Stone`,
    description: location.description,
    keywords: [
      `luxury real estate ${location.name.toLowerCase()}`,
      `property services ${location.name.toLowerCase()}`,
      'french riviera real estate',
    ].join(', '),
  }
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { locationSlug } = await params
  const location = getLocationBySlug(locationSlug)

  if (!location) {
    notFound()
  }

  const serviceLookup = new Map(getAllServices().map((service) => [service.slug, service]))
  const locationPages = getPagesByLocation(location.slug)
  const serviceEntries = locationPages
    .map((page) => ({
      page,
      service: serviceLookup.get(page.serviceSlug),
    }))
    .sort((a, b) => a.page.service.localeCompare(b.page.service))

  return (
    <div className="min-h-screen">
      <section className="relative py-28 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <p className="text-sm uppercase tracking-widest text-gold font-semibold mb-3">
            Location Profile
          </p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-5">{location.name}</h1>
          <p className="text-lg text-stone-light max-w-3xl mx-auto">{location.description}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">Type</div>
              <div className="font-semibold text-lg text-gray-900">{location.type}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">Luxury Appeal</div>
              <div className="font-semibold text-lg text-gray-900">{location.luxuryAppeal}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">Services Available</div>
              <div className="font-semibold text-lg text-gray-900">{serviceEntries.length}</div>
            </div>
          </div>

          <div className="max-w-4xl mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Why {location.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {location.highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <i className="fas fa-check-circle text-azure mt-1"></i>
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-center">
              Services in {location.name}
            </h2>
            <p className="text-gray-600 text-center mb-10">
              Browse all location-specific service pages available for this market.
            </p>
          </div>

          {serviceEntries.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center text-gray-600">
              Service pages for this location are not published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceEntries.map(({ page, service }) => (
                <div
                  key={page.id}
                  className="border border-gray-200 rounded-xl p-6 hover:border-azure hover:shadow-lg transition-all"
                >
                  <h3 className="text-xl font-heading font-bold mb-2">{page.service}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {service?.shortDescription || page.introduction.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/${page.id}`}
                      className="text-azure font-semibold inline-flex items-center gap-2 hover:text-azure-light transition-colors"
                    >
                      View Service Page
                      <i className="fas fa-arrow-right"></i>
                    </Link>
                    <Link
                      href={`/services/${page.serviceSlug}`}
                      className="text-gray-600 hover:text-azure transition-colors"
                    >
                      Service Overview
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Speak with a Local Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
