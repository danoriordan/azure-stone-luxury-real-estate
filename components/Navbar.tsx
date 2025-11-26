'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-white/95 backdrop-blur-md'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <Link href="/" className="text-2xl font-heading font-semibold flex items-center gap-2">
            <span style={{ color: 'var(--color-azure)' }}>Azure</span>
            <span style={{ color: 'var(--color-gold)' }}>&</span>
            <span style={{ color: 'var(--color-stone-dark)' }}>Stone</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <Link href="/services" className="text-sm font-medium text-gray-700 uppercase tracking-wide hover:text-gold transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link href="/locations" className="text-sm font-medium text-gray-700 uppercase tracking-wide hover:text-gold transition-colors">
                Locations
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm font-medium text-gray-700 uppercase tracking-wide hover:text-gold transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm font-medium text-gray-700 uppercase tracking-wide hover:text-gold transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <a href="tel:+33493123456" className="bg-azure text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-azure-light transition-all inline-flex items-center gap-2">
                <i className="fas fa-phone"></i> +33 4 93 12 34 56
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-700 transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t">
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-gray-700 uppercase tracking-wide">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/locations" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-gray-700 uppercase tracking-wide">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-gray-700 uppercase tracking-wide">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm font-medium text-gray-700 uppercase tracking-wide">
                  Contact
                </Link>
              </li>
              <li>
                <a href="tel:+33493123456" className="bg-azure text-white px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 w-full justify-center">
                  <i className="fas fa-phone"></i> +33 4 93 12 34 56
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
