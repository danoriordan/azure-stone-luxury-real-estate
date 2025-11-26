import Image from 'next/image'
import Link from 'next/link'
import { getAllServices, getAllLocations, getBusinessProfile, getAllServicePages } from '@/lib/data'

export default function Home() {
  const services = getAllServices()
  const locations = getAllLocations()
  const businessProfile = getBusinessProfile()
  const allPages = getAllServicePages()

  // Get core locations
  const coreLocations = locations.filter(loc => loc.isCore)

  // Get featured pages (first 6)
  const featuredPages = allPages.slice(0, 6)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&h=1080&fit=crop"
            alt="Luxury villa French Riviera"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-azure-dark/90 to-azure/80"></div>
        </div>

        <div className="container-custom relative z-10 text-center text-white py-24">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
              Bespoke Luxury<br />
              <span className="text-gold">French Riviera</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-light mb-8 tracking-wide">
              Exclusive properties in Valbonne, Mougins, Cannes & Opio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/services" className="btn-primary">
                View Services
              </Link>
              <Link href="/contact" className="btn-secondary">
                Private Inquiry
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-gold mb-2">
                  {allPages.length}+
                </div>
                <div className="text-sm text-stone-light uppercase tracking-wide">
                  Service Locations
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-gold mb-2">
                  {locations.length}+
                </div>
                <div className="text-sm text-stone-light uppercase tracking-wide">
                  Locations
                </div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-gold mb-2">
                  98%
                </div>
                <div className="text-sm text-stone-light uppercase tracking-wide">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          <a href="#featured" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <i className="fas fa-chevron-down text-2xl text-white"></i>
          </a>
        </div>
      </section>

      {/* Featured Services Section */}
      <section id="featured" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-gold uppercase tracking-widest">
              Bespoke Service
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6">
              Exceptional Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tailored real estate services for discerning clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-azure to-azure-light rounded-full flex items-center justify-center text-white text-3xl mb-6 mx-auto">
                  <i className={`fas fa-${service.icon || 'star'}`}></i>
                </div>
                <h3 className="text-xl font-heading font-semibold mb-4 text-center">
                  {service.name}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-gold uppercase tracking-widest">
              Prime Locations
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6">
              Prestigious Addresses
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the French Riviera's most sought-after locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreLocations.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={`https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=450&fit=crop`}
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
                  <p className="text-sm text-stone-light mb-2">
                    {location.population ? `${location.population.toLocaleString()} residents` : location.type}
                  </p>
                  <span className="text-xs px-3 py-1 bg-gold/90 rounded-full uppercase font-semibold inline-block">
                    {location.luxuryAppeal}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/locations" className="btn-outline">
              Explore All Locations
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-semibold text-gold uppercase tracking-widest">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6">
                Where Azure Meets Stone
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>{businessProfile.description}</p>
                <p>
                  Our name reflects our philosophy: the meeting of azure Mediterranean skies with the timeless stone of Provençal architecture.
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {businessProfile.uniqueSellingPoints.slice(0, 3).map((usp: string, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <i className="fas fa-check-circle text-2xl text-gold"></i>
                    </div>
                    <p className="text-gray-700">{usp}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/about" className="btn-primary">
                  Learn More About Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] relative rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=1000&fit=crop"
                  alt="Luxury villa interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-azure text-white p-8 rounded-xl shadow-xl max-w-xs">
                <div className="text-5xl font-heading font-bold text-gold mb-2">
                  €3.2B
                </div>
                <div className="text-sm uppercase tracking-wide">
                  In Luxury Transactions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-gold uppercase tracking-widest">
              Client Voices
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-6">
              Trusted by Distinguished Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessProfile.testimonials.map((testimonial: any, index: number) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <div className="flex gap-1 text-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold text-gray-800">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-azure text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Begin Your Journey
          </h2>
          <p className="text-xl text-stone-light mb-8 max-w-2xl mx-auto">
            Whether you're seeking your dream villa or looking to list an exceptional property,
            our team is ready to provide bespoke guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-gold text-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:bg-[#C29D2E] transition-all inline-flex items-center justify-center gap-2">
              Schedule Consultation
            </Link>
            <a href="tel:+33493123456" className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:bg-white hover:text-azure transition-all inline-flex items-center justify-center gap-2">
              <i className="fas fa-phone"></i> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
