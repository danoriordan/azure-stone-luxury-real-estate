import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Azure & Stone | Luxury Real Estate French Riviera',
  description: 'Bespoke luxury real estate services in the French Riviera. Exclusive properties in Valbonne, Mougins, Cannes, and Opio.',
  keywords: 'luxury real estate, French Riviera, Valbonne, Mougins, Cannes, property search, villas',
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
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
