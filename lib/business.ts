export const BUSINESS = {
  brandName: 'Azure & Stone',
  legalName: 'AZURE & STONE IMMOBILIER',
  url: 'https://azurestone.ai',
  email: 'stephanie@azurestone.ai',
  phone: '+33 7 68 77 46 44',
  phoneTel: '+33768774644',
  president: 'Stéphanie Fraudet',
  siren: '995250719',
  cpi: 'CPI06052026000000003',
  address: {
    street: '15 Avenue des Courmettes, Cidex 261',
    locality: 'Roquefort-les-Pins',
    postalCode: '06330',
    country: 'France',
    countryCode: 'FR',
  },
  geo: {
    latitude: 43.665,
    longitude: 7.045,
  },
  areasServed: [
    'Roquefort-les-Pins',
    'Mougins',
    'Valbonne',
    'Opio',
    'Le Rouret',
    'Cannes',
    "Côte d'Azur",
  ],
  sameAs: [
    'https://www.linkedin.com/company/azure-and-stone',
    'https://www.youtube.com/@AzureStoneLuxuryRealEstate',
    'https://www.rightmove.co.uk/estate-agents/agent/Azure-and-Stone/Roquefort-les-Pins-84054.html',
  ],
  hours: {
    en: 'Monday – Friday: 9:00 – 18:00. Saturday by appointment. Sunday closed.',
    fr: 'Lundi – vendredi : 9h00 – 18h00. Samedi sur rendez-vous. Dimanche fermé.',
  },
} as const

export function formatAddress(locale: 'en' | 'fr' = 'en'): string {
  const { street, postalCode, locality, country } = BUSINESS.address
  if (locale === 'fr') {
    return `${street}\n${postalCode} ${locality}, ${country}`
  }
  return `${street}\n${postalCode} ${locality}, ${country}`
}
