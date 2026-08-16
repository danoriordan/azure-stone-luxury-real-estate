import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: 'Azure & Stone | Luxury Real Estate French Riviera',
  description:
    'Azure & Stone helps international buyers purchase luxury villas on the French Riviera. Bespoke property search in Roquefort-les-Pins, Mougins, Valbonne, Opio, Le Rouret, and Cannes.',
  keywords:
    'luxury real estate, French Riviera, luxury villas, international buyers, Valbonne, Mougins, Cannes, Roquefort-les-Pins, property search',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Azure & Stone | Luxury Real Estate French Riviera',
    description:
      'Azure & Stone helps international buyers purchase luxury villas on the French Riviera.',
    url: BUSINESS.url,
    siteName: BUSINESS.brandName,
    locale: 'en_GB',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <StructuredData />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
