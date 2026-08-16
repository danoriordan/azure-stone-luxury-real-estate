'use client'

import { useState } from 'react'
import { BUSINESS, formatAddress } from '@/lib/business'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // In production, this would call your API
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', interest: '', message: '' })
    }, 1000)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-r from-azure-dark to-azure text-white">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Begin Your Journey
          </h1>
          <p className="text-xl text-stone-light max-w-3xl mx-auto">
            Azure & Stone helps international buyers purchase luxury villas on the French Riviera. Contact our team in Roquefort-les-Pins for bespoke property guidance.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {BUSINESS.brandName} ({BUSINESS.legalName}) is available to discuss your French Riviera property needs. We provide personalized guidance for international buyers seeking luxury villas across the Côte d&apos;Azur.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <i className="fas fa-phone text-2xl text-azure"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone / Téléphone</h3>
                    <a href={`tel:${BUSINESS.phoneTel}`} className="text-gray-600 hover:text-azure">
                      {BUSINESS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <i className="fas fa-envelope text-2xl text-azure"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href={`mailto:${BUSINESS.email}`} className="text-gray-600 hover:text-azure">
                      {BUSINESS.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-2xl text-azure"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Office / Bureau</h3>
                    <address className="not-italic text-gray-600 whitespace-pre-line">
                      {formatAddress('en')}
                    </address>
                    <address className="not-italic text-gray-600 whitespace-pre-line mt-3 pt-3 border-t border-gray-200">
                      {formatAddress('fr')}
                    </address>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <i className="fas fa-clock text-2xl text-azure"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Hours / Horaires</h3>
                    <p className="text-gray-600">{BUSINESS.hours.en}</p>
                    <p className="text-gray-600 mt-2">{BUSINESS.hours.fr}</p>
                  </div>
                </div>

                <div className="text-sm text-gray-500 pt-2 border-t border-gray-200">
                  <p>{BUSINESS.legalName}</p>
                  <p>SIREN {BUSINESS.siren} · CPI {BUSINESS.cpi}</p>
                  <p>Président : {BUSINESS.president}</p>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href={BUSINESS.sameAs[0]} className="w-10 h-10 flex items-center justify-center bg-azure text-white rounded-full hover:bg-azure-light transition-colors">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href={BUSINESS.sameAs[1]} className="w-10 h-10 flex items-center justify-center bg-azure text-white rounded-full hover:bg-azure-light transition-colors">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/20 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/20 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Interest
                  </label>
                  <select
                    id="interest"
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/20 transition-colors"
                  >
                    <option value="">Select an option</option>
                    <option value="buying">Buying a Property</option>
                    <option value="selling">Selling a Property</option>
                    <option value="investment">Investment Opportunities</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/20 transition-colors resize-y"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full btn-primary justify-center"
                >
                  {status === 'sending' ? (
                    <><i className="fas fa-spinner fa-spin mr-2"></i> Sending...</>
                  ) : status === 'success' ? (
                    <><i className="fas fa-check mr-2"></i> Sent Successfully</>
                  ) : (
                    <><i className="fas fa-paper-plane mr-2"></i> Send Private Inquiry</>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-2">
                  <i className="fas fa-lock text-green-600"></i>
                  Your information is kept strictly confidential
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
