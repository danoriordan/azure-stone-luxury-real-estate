import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServicePageBySlug, getAllServicePageSlugs } from '@/lib/data'

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all service pages
export async function generateStaticParams() {
  const slugs = getAllServicePageSlugs()
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const page = getServicePageBySlug(resolvedParams.slug)

  if (!page) {
    return {
      title: 'Page Not Found',
    }
  }

  return {
    title: page.seo.pageTitle,
    description: page.seo.metaDescription,
    keywords: [...page.seo.keywords, ...page.seo.localKeywords].join(', '),
    openGraph: {
      title: page.seo.pageTitle,
      description: page.seo.metaDescription,
      images: [page.seo.ogImage],
    },
  }
}

export default async function ServiceLocationPage({ params }: PageProps) {
  const resolvedParams = await params
  const page = getServicePageBySlug(resolvedParams.slug)

  if (!page) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={page.hero.backgroundImage.url}
            alt={page.hero.backgroundImage.alt}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-azure-dark/90 to-azure/80"></div>
        </div>

        <div className="container-custom relative z-10 text-white py-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Breadcrumbs */}
            <div className="flex items-center justify-center gap-2 text-sm text-stone-light mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white">Services</Link>
              <span>/</span>
              <Link href={`/services/${page.serviceSlug}`} className="hover:text-white">{page.service}</Link>
              <span>/</span>
              <span className="text-white">{page.location}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              {page.hero.headline}
            </h1>
            <p className="text-xl md:text-2xl text-stone-light mb-8">
              {page.hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact-cta" className="btn-primary">
                {page.hero.ctaPrimary}
              </a>
              <Link href={`/locations/${page.locationSlug}`} className="btn-secondary">
                {page.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              {page.introduction.heading}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {page.introduction.description}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      {page.benefits && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">
              {page.benefits.heading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {page.benefits.benefitsList.map((benefit: any, index: number) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-xl mb-4">
                    <i className={`fas fa-${benefit.icon || 'star'}`}></i>
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      {page.process && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">
              {page.process.heading}
            </h2>
            <div className="max-w-4xl mx-auto space-y-8">
              {page.process.steps.map((step: any, index: number) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-azure text-white rounded-full flex items-center justify-center text-2xl font-heading font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-heading font-semibold mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-2">
                      {step.description}
                    </p>
                    {step.timeline && (
                      <span className="text-sm text-gold font-semibold">
                        <i className="fas fa-clock mr-2"></i>
                        {step.timeline}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Location Insights */}
      {page.locationInsights && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                {page.locationInsights.heading}
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8 whitespace-pre-line">
                {page.locationInsights.description}
              </div>
              {page.locationInsights.highlights && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {page.locationInsights.highlights.map((highlight: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <i className="fas fa-check-circle text-azure text-xl mt-1"></i>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {page.testimonials && page.testimonials.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">
              Client Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {page.testimonials.map((testimonial: any, index: number) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="flex gap-1 text-gold mb-4">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                  <p className="text-gray-700 italic mb-4 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="font-semibold text-gray-800">
                      {testimonial.author}
                    </div>
                    {testimonial.location && (
                      <div className="text-sm text-gray-500">
                        {testimonial.location}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faq && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">
              {page.faq.heading}
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {page.faq.questions.map((faq: any, index: number) => (
                <details key={index} className="bg-white p-6 rounded-xl shadow-md group">
                  <summary className="font-semibold text-lg cursor-pointer flex justify-between items-center">
                    {faq.question}
                    <i className="fas fa-chevron-down group-open:rotate-180 transition-transform"></i>
                  </summary>
                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section id="contact-cta" className="section-padding bg-azure text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            {page.callToAction?.heading || `Ready to Get Started in ${page.location}?`}
          </h2>
          <p className="text-xl text-stone-light mb-8 max-w-2xl mx-auto">
            {page.callToAction?.description || `Contact our team to discuss your ${page.service.toLowerCase()} needs in ${page.location}.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-gold text-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:bg-[#C29D2E] transition-all inline-flex items-center justify-center gap-2">
              {page.callToAction?.ctaPrimary || 'Schedule Consultation'}
            </Link>
            <a href="tel:+33493123456" className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg font-semibold uppercase tracking-wide hover:bg-white hover:text-azure transition-all inline-flex items-center justify-center gap-2">
              <i className="fas fa-phone"></i> Call Now
            </a>
          </div>

          {page.callToAction?.contactInfo && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {page.callToAction.contactInfo.phone && (
                <div>
                  <i className="fas fa-phone text-2xl text-gold mb-2"></i>
                  <div className="text-sm font-semibold">Phone</div>
                  <a href={`tel:${page.callToAction.contactInfo.phone}`} className="text-stone-light hover:text-white">
                    {page.callToAction.contactInfo.phone}
                  </a>
                </div>
              )}
              {page.callToAction.contactInfo.email && (
                <div>
                  <i className="fas fa-envelope text-2xl text-gold mb-2"></i>
                  <div className="text-sm font-semibold">Email</div>
                  <a href={`mailto:${page.callToAction.contactInfo.email}`} className="text-stone-light hover:text-white">
                    {page.callToAction.contactInfo.email}
                  </a>
                </div>
              )}
              {page.callToAction.contactInfo.availability && (
                <div>
                  <i className="fas fa-clock text-2xl text-gold mb-2"></i>
                  <div className="text-sm font-semibold">Availability</div>
                  <div className="text-stone-light">
                    {page.callToAction.contactInfo.availability}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Related Services */}
      {page.relatedServices && page.relatedServices.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center">
              Related Services in {page.location}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {page.relatedServices.map((service: any, index: number) => (
                <Link
                  key={index}
                  href={`/${service.serviceSlug}-${page.locationSlug}`}
                  className="p-6 border-2 border-gray-200 rounded-xl hover:border-azure hover:shadow-lg transition-all"
                >
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    {service.serviceName}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {service.shortDescription}
                  </p>
                  <span className="text-azure text-sm font-semibold mt-3 inline-block">
                    Learn More <i className="fas fa-arrow-right ml-1"></i>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
