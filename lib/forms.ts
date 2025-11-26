/**
 * Form Submission Handlers for Azure & Stone Luxury Real Estate
 *
 * This module provides helper functions for handling various form submissions
 * including contact inquiries, viewing requests, valuations, and more.
 */

import { prisma } from './db'
import { v4 as uuidv4 } from 'uuid'

// Helper function to generate CUID-like IDs (compatible with Prisma @default(cuid()))
function generateCuid(): string {
  return uuidv4()
}

/**
 * Submit a contact inquiry form
 */
export async function submitContactInquiry(data: {
  name: string
  email: string
  phone?: string
  message: string
  propertyInterest?: string
  budget?: string
  timeline?: string
  inquiryType?: string
  source?: string
  referrer?: string
  ipAddress?: string
  userAgent?: string
}) {
  return await prisma.contactInquiry.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Submit a property viewing request
 */
export async function submitViewingRequest(data: {
  name: string
  email: string
  phone: string
  propertyId?: string
  propertyName?: string
  propertyAddress?: string
  preferredDate?: Date
  preferredTime?: string
  alternativeDate?: Date
  alternativeTime?: string
  message?: string
  numberOfPeople?: number
  requiresTranslator?: boolean
}) {
  return await prisma.propertyViewingRequest.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Subscribe to newsletter
 */
export async function subscribeToNewsletter(data: {
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  interests?: string[]
  preferredLocations?: string[]
  priceRange?: string
}) {
  return await prisma.newsletterSubscriber.upsert({
    where: { email: data.email },
    update: {
      ...data,
      active: true,
      unsubscribedAt: null,
    },
    create: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Submit a property valuation request
 */
export async function submitValuationRequest(data: {
  name: string
  email: string
  phone: string
  propertyAddress: string
  propertyType: string
  estimatedSize?: string
  bedrooms?: number
  bathrooms?: number
  yearBuilt?: number
  hasSeaView?: boolean
  hasPool?: boolean
  hasGarden?: boolean
  recentRenovations?: string
  message?: string
  urgency?: string
}) {
  return await prisma.propertyValuationRequest.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Submit an investment inquiry
 */
export async function submitInvestmentInquiry(data: {
  name: string
  email: string
  phone?: string
  company?: string
  investmentBudget: string
  preferredType?: string[]
  locations?: string[]
  expectedReturn?: string
  timeframe?: string
  experience?: string
  message?: string
}) {
  return await prisma.investmentInquiry.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Submit a callback request
 */
export async function submitCallbackRequest(data: {
  name: string
  phone: string
  email?: string
  bestTimeToCall?: string
  preferredLanguage?: string
  subject?: string
  propertyId?: string
}) {
  return await prisma.callbackRequest.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Submit a VIP client registration
 */
export async function submitVIPRegistration(data: {
  firstName: string
  lastName: string
  email: string
  phone: string
  nationality?: string
  budget: string
  propertyTypes?: string[]
  locations?: string[]
  urgency?: string
  privateViewings?: boolean
  exclusiveListings?: boolean
  conciergeService?: boolean
}) {
  return await prisma.vIPClientRegistration.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Track a page view for analytics
 */
export async function trackPageView(data: {
  pageUrl: string
  pageType: string
  serviceName?: string
  locationName?: string
  propertyId?: string
  referrer?: string
  userAgent?: string
  ipAddress?: string
  country?: string
  sessionId?: string
}) {
  return await prisma.pageView.create({
    data: {
      id: generateCuid(),
      ...data,
    },
  })
}

/**
 * Get recent contact inquiries with pagination
 */
export async function getRecentInquiries(limit: number = 10, offset: number = 0) {
  return await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
    skip: offset,
  })
}

/**
 * Get inquiries by status
 */
export async function getInquiriesByStatus(status: string) {
  return await prisma.contactInquiry.findMany({
    where: { status },
    orderBy: { createdAt: 'desc' },
  })
}

/**
 * Update inquiry status
 */
export async function updateInquiryStatus(id: string, status: string, notes?: string) {
  return await prisma.contactInquiry.update({
    where: { id },
    data: {
      status,
      notes,
      updatedAt: new Date(),
    },
  })
}
