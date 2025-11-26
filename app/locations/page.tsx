import Image from 'next/image'
import Link from 'next/link'
import { getAllLocations, getPagesByLocation } from '@/lib/data'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'French Riviera Locations | Azure & Stone',
  description: 'Discover luxury properties across 48 prestigious locations on the French Riviera including Valbonne, Mougins, Cannes, Monaco, and more.',
  keywords: 'French Riviera locations, Valbonne, Mougins, Cannes, luxury property locations, Côte d\'Azur',
}

export default function LocationsPage() {
  const locations = getAllLocations()
  const coreLocations = locations.filter(loc => loc.isCore)
  const otherLocations = locations.filter(loc => !loc.isCore)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <span className="text-sm font-semibold text-gold uppercase tracking-widest">
            Explore the Riviera
          </span>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mt-4 mb-6">
            Prestigious Locations
          </h1>
          <p className="text-xl text-stone-light max-w-3xl mx-auto">
            From medieval hilltop villages to glamorous coastal resorts - discover {locations.length} exceptional locations
          </p>
        </div>
      </section>

      {/* Core Locations */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">
              Core Service Areas
            </h2>
            <p className="text-lg text-gray-600">
              Our primary focus areas with deep market expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreLocations.map((location) => {
              const pages = getPagesByLocation(location.slug)

              return (
                <Link
                  key={location.slug}
                  href={`/locations/${location.slug}`}
                  className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=450&fit=crop"
                      alt={location.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-heading font-bold mb-2">
                      {location.name}
                    </h3>
                    <p className="text-sm text-stone-light mb-3 line-clamp-2">
                      {location.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-3 py-1 bg-gold/90 rounded-full uppercase font-semibold">
                        {location.luxuryAppeal}
                      </span>
                      <span className="text-xs text-stone-light">
                        {pages.length} services
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* All Locations */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">
              Extended Service Area
            </h2>
            <p className="text-lg text-gray-600">
              Additional locations across the French Riviera
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherLocations.map((location) => {
              const pages = getPagesByLocation(location.slug)

              return (
                <Link
                  key={location.slug}
                  href={`/locations/${location.slug}`}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all group border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-heading font-bold mb-1 group-hover:text-azure transition-colors">
                        {location.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {location.type} • {location.luxuryAppeal}
                      </p>
                    </div>
                    <i className="fas fa-arrow-right text-azure opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {location.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    {location.population && (
                      <span>
                        <i className="fas fa-users mr-1"></i>
                        {location.population.toLocaleString()}
                      </span>
                    )}
                    <span>
                      <i className="fas fa-briefcase mr-1"></i>
                      {pages.length} services
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Location Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-heading font-bold mb-12 text-center">
            Find Your Perfect Location
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <i className="fas fa-star text-3xl text-gold mb-4"></i>
              <h3 className="font-heading font-bold mb-2">
                Ultra-Luxury
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                World-class addresses: Cap d'Antibes, Saint-Jean-Cap-Ferrat, Monaco
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <i className="fas fa-golf-ball text-3xl text-azure mb-4"></i>
              <h3 className="font-heading font-bold mb-2">
                Golf Communities
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Prestigious estates: Mougins, Opio, Mandelieu-la-Napoule
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <i className="fas fa-palette text-3xl text-gold mb-4"></i>
              <h3 className="font-heading font-bold mb-2">
                Art & Culture
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Historic charm: Saint-Paul-de-Vence, Vence, Tourrettes-sur-Loup
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <i className="fas fa-umbrella-beach text-3xl text-azure mb-4"></i>
              <h3 className="font-heading font-bold mb-2">
                Coastal Living
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Beachfront luxury: Cannes, Antibes, Villefranche-sur-Mer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-azure text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Not Sure Which Location is Right for You?
          </h2>
          <p className="text-xl text-stone-light mb-8 max-w-2xl mx-auto">
            Our local experts can help you discover the perfect French Riviera location based on your lifestyle, budget, and preferences.
          </p>
          <Link href="/contact" className="btn-primary">
            Schedule Location Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
