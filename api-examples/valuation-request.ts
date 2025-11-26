/**
 * API Route Example: Property Valuation Request
 *
 * NextJS App Router: app/api/valuation/route.ts
 * NextJS Pages Router: pages/api/valuation.ts
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitValuationRequest } from '@/lib/forms'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.phone || !body.propertyAddress || !body.propertyType) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, phone, propertyAddress, and propertyType are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Submit to database
    const valuation = await submitValuationRequest({
      name: body.name,
      email: body.email,
      phone: body.phone,
      propertyAddress: body.propertyAddress,
      propertyType: body.propertyType,
      estimatedSize: body.estimatedSize,
      bedrooms: body.bedrooms ? parseInt(body.bedrooms) : undefined,
      bathrooms: body.bathrooms ? parseInt(body.bathrooms) : undefined,
      yearBuilt: body.yearBuilt ? parseInt(body.yearBuilt) : undefined,
      hasSeaView: body.hasSeaView === true,
      hasPool: body.hasPool === true,
      hasGarden: body.hasGarden === true,
      recentRenovations: body.recentRenovations,
      message: body.message,
      urgency: body.urgency,
    })

    // TODO: Send email notification to valuation team
    // TODO: Send confirmation email to property owner
    // TODO: Schedule valuation appointment if urgency is "immediate"

    return NextResponse.json({
      success: true,
      message: 'Your valuation request has been received. Our team will contact you within 24 hours.',
      valuationId: valuation.id,
    })

  } catch (error) {
    console.error('Valuation request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit valuation request. Please try again.' },
      { status: 500 }
    )
  }
}
