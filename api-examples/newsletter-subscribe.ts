/**
 * API Route Example: Newsletter Subscription
 *
 * NextJS App Router: app/api/newsletter/route.ts
 * NextJS Pages Router: pages/api/newsletter.ts
 */

import { NextRequest, NextResponse } from 'next/server'
import { subscribeToNewsletter } from '@/lib/forms'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.email) {
      return NextResponse.json(
        { error: 'Email address is required' },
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

    // Submit to database (upsert - update if exists, create if new)
    const subscriber = await subscribeToNewsletter({
      email: body.email,
      firstName: body.firstName,
      lastName: body.lastName,
      phone: body.phone,
      interests: body.interests || [],
      preferredLocations: body.preferredLocations || [],
      priceRange: body.priceRange,
    })

    // TODO: Send welcome email with newsletter info
    // TODO: Add to email marketing platform (SendGrid, Mailchimp, etc.)

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing! You will receive our latest property listings.',
      subscriberId: subscriber.id,
    })

  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    )
  }
}

// Unsubscribe endpoint
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json(
        { error: 'Email address is required' },
        { status: 400 }
      )
    }

    const { prisma } = await import('@/lib/db')

    await prisma.newsletterSubscriber.update({
      where: { email },
      data: {
        active: false,
        unsubscribedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      message: 'You have been unsubscribed from our newsletter.',
    })

  } catch (error) {
    console.error('Newsletter unsubscribe error:', error)
    return NextResponse.json(
      { error: 'Failed to unsubscribe. Please try again.' },
      { status: 500 }
    )
  }
}
