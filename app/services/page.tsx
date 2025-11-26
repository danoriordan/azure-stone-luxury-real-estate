import Link from 'next/link'
import { getAllServices, getPagesByService } from '@/lib/data'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Luxury Real Estate Services | Azure & Stone',
  description: 'Comprehensive luxury real estate services on the French Riviera including property search, off-market access, property management, and investment advisory.',
  keywords: 'luxury real estate services, French Riviera, property search, investment advisory, property management',
}

export default function ServicesPage() {
  const services = getAllServices()

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <span className="text-sm font-semibold text-gold uppercase tracking-widest">
            Bespoke Services
          </span>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mt-4 mb-6">
            Exceptional Real Estate Services
          </h1>
          <p className="text-xl text-stone-light max-w-3xl mx-auto">
            Tailored services for discerning clients seeking luxury properties on the French Riviera
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const pages = getPagesByService(service.slug)

              return (
                <div
                  key={service.slug}
                  className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-azure hover:shadow-xl transition-all group"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-azure to-azure-light rounded-full flex items-center justify-center text-white text-3xl mb-6 group-hover:scale-110 transition-transform">
                    <i className={`fas fa-${service.icon || 'star'}`}></i>
                  </div>
                  <h2 className="text-2xl font-heading font-bold mb-4">
                    {service.name}
                  </h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <div className="text-sm text-gray-500 mb-6">
                    <i className="fas fa-map-marker-alt mr-2 text-azure"></i>
                    Available in {pages.length} locations
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-azure font-semibold hover:text-azure-light transition-colors inline-flex items-center gap-2"
                  >
                    Explore Service
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Let's Discuss Your Needs
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Every client is unique. Schedule a consultation to discover how our bespoke services can help you achieve your French Riviera property goals.
          </p>
          <Link href="/contact" className="btn-primary">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
