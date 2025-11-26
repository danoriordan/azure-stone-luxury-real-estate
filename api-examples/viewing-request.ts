/**
 * API Route Example: Property Viewing Request
 *
 * NextJS App Router: app/api/viewing/route.ts
 * NextJS Pages Router: pages/api/viewing.ts
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitViewingRequest } from '@/lib/forms'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and phone are required' },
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

    // Parse dates if provided
    const preferredDate = body.preferredDate ? new Date(body.preferredDate) : undefined
    const alternativeDate = body.alternativeDate ? new Date(body.alternativeDate) : undefined

    // Submit to database
    const viewing = await submitViewingRequest({
      name: body.name,
      email: body.email,
      phone: body.phone,
      propertyId: body.propertyId,
      propertyName: body.propertyName,
      propertyAddress: body.propertyAddress,
      preferredDate,
      preferredTime: body.preferredTime,
      alternativeDate,
      alternativeTime: body.alternativeTime,
      message: body.message,
      numberOfPeople: body.numberOfPeople ? parseInt(body.numberOfPeople) : undefined,
      requiresTranslator: body.requiresTranslator === true,
    })

    // TODO: Send email notification to sales team
    // TODO: Send confirmation email to customer with viewing details

    return NextResponse.json({
      success: true,
      message: 'Your viewing request has been received. We will confirm the appointment shortly.',
      viewingId: viewing.id,
    })

  } catch (error) {
    console.error('Viewing request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit viewing request. Please try again.' },
      { status: 500 }
    )
  }
}
