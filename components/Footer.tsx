import Link from 'next/link'
import { BUSINESS, formatAddress } from '@/lib/business'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-800 text-gray-300 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="text-2xl font-heading font-semibold mb-4 flex items-center gap-2">
              <span style={{ color: 'var(--color-azure-light)' }}>Azure</span>
              <span style={{ color: 'var(--color-gold)' }}>&</span>
              <span style={{ color: 'var(--color-stone)' }}>Stone</span>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Bespoke luxury real estate on the French Riviera
            </p>
            <address className="not-italic text-sm text-gray-400 space-y-3 mb-6">
              <p className="whitespace-pre-line">{formatAddress('en')}</p>
              <p>
                <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-gold transition-colors">
                  {BUSINESS.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-gold transition-colors">
                  {BUSINESS.email}
                </a>
              </p>
              <p className="pt-2 border-t border-gray-700 whitespace-pre-line">
                {formatAddress('fr')}
              </p>
            </address>
            <p className="text-xs text-gray-500">
              {BUSINESS.legalName} · SIREN {BUSINESS.siren} · CPI {BUSINESS.cpi}
            </p>
          </div>

          {/* Properties Column */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 uppercase tracking-wide">
              Locations
            </h4>
            <ul className="space-y-2">
              <li><Link href="/locations/valbonne" className="text-sm text-gray-400 hover:text-gold transition-colors">Valbonne</Link></li>
              <li><Link href="/locations/mougins" className="text-sm text-gray-400 hover:text-gold transition-colors">Mougins</Link></li>
              <li><Link href="/locations/cannes" className="text-sm text-gray-400 hover:text-gold transition-colors">Cannes</Link></li>
              <li><Link href="/locations/opio" className="text-sm text-gray-400 hover:text-gold transition-colors">Opio</Link></li>
              <li><Link href="/locations" className="text-sm text-gray-400 hover:text-gold transition-colors">All Locations</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 uppercase tracking-wide">
              Services
            </h4>
            <ul className="space-y-2">
              <li><Link href="/services/property-search" className="text-sm text-gray-400 hover:text-gold transition-colors">Property Search</Link></li>
              <li><Link href="/services/off-market-properties" className="text-sm text-gray-400 hover:text-gold transition-colors">Off-Market Properties</Link></li>
              <li><Link href="/services/property-management" className="text-sm text-gray-400 hover:text-gold transition-colors">Property Management</Link></li>
              <li><Link href="/services/investment-advisory" className="text-sm text-gray-400 hover:text-gold transition-colors">Investment Advisory</Link></li>
              <li><Link href="/services/luxury-rentals" className="text-sm text-gray-400 hover:text-gold transition-colors">Luxury Rentals</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 uppercase tracking-wide">
              Company
            </h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-gray-400 hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-sm text-gray-400 hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-gray-400 hover:text-gold transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} {BUSINESS.brandName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href={BUSINESS.sameAs[0]} aria-label="LinkedIn" className="w-9 h-9 flex items-center justify-center bg-gray-700 text-gray-300 rounded-full hover:bg-gold hover:text-white transition-all">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href={BUSINESS.sameAs[1]} aria-label="YouTube" className="w-9 h-9 flex items-center justify-center bg-gray-700 text-gray-300 rounded-full hover:bg-gold hover:text-white transition-all">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
