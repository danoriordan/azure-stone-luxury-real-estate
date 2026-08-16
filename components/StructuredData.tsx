import { getRealEstateAgentJsonLd } from '@/lib/structured-data'

export default function StructuredData() {
  const jsonLd = getRealEstateAgentJsonLd()

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
