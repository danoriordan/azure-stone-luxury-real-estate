import Image from 'next/image'
import Link from 'next/link'
import { getBusinessProfile } from '@/lib/data'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Azure & Stone | Luxury Real Estate French Riviera',
  description: 'Learn about Azure & Stone, the premier boutique luxury real estate agency specializing in exclusive properties across Valbonne, Mougins, Cannes, and the French Riviera.',
}

export default function AboutPage() {
  const profile = getBusinessProfile()

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Where Azure Meets Stone
          </h1>
          <p className="text-xl text-stone-light max-w-3xl mx-auto">
            {profile.tagline}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed">
              {profile.description}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mt-6">
              Our name reflects our philosophy: the meeting of azure Mediterranean skies with the timeless stone of Provençal architecture. This balance of natural beauty and enduring craftsmanship guides everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-4xl font-heading font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {profile.brandValues.map((value: string, index: number) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                <i className="fas fa-gem text-3xl text-gold mb-4"></i>
                <h3 className="text-xl font-heading font-semibold mb-2">
                  {value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USPs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-heading font-bold text-center mb-12">
            Why Choose Azure & Stone
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {profile.uniqueSellingPoints.map((usp: string, index: number) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <i className="fas fa-check-circle text-2xl text-azure"></i>
                </div>
                <p className="text-gray-700">{usp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Certifications */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-heading font-bold mb-12">
            Professional Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {profile.certifications.map((cert: string, index: number) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <i className="fas fa-certificate text-3xl text-gold mb-4"></i>
                <p className="font-semibold">{cert}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-heading font-bold mb-6">
              Multilingual Service
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {profile.languagesSpoken.map((lang: string, index: number) => (
                <span key={index} className="px-4 py-2 bg-azure/10 text-azure rounded-full text-sm font-semibold">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-azure text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Let's Begin Your Journey
          </h2>
          <p className="text-xl text-stone-light mb-8 max-w-2xl mx-auto">
            Experience the Azure & Stone difference. Schedule a consultation with our team.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
