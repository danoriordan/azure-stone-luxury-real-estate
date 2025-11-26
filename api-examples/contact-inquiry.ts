/**
 * API Route Example: Contact Inquiry Submission
 *
 * NextJS App Router: app/api/contact/route.ts
 * NextJS Pages Router: pages/api/contact.ts
 */

import { NextRequest, NextResponse } from 'next/server'
import { submitContactInquiry } from '@/lib/forms'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and message are required' },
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

    // Get metadata from request
    const ipAddress = request.headers.get('x-forwarded-for') ||
                      request.headers.get('x-real-ip') ||
                      request.headers.get('cf-connecting-ip')
    const userAgent = request.headers.get('user-agent')
    const referrer = request.headers.get('referer')

    // Submit to database
    const inquiry = await submitContactInquiry({
      name: body.name,
      email: body.email,
      phone: body.phone,
      message: body.message,
      propertyInterest: body.propertyInterest,
      budget: body.budget,
      timeline: body.timeline,
      inquiryType: body.inquiryType || 'general',
      source: body.source,
      referrer: referrer || undefined,
      ipAddress: ipAddress || undefined,
      userAgent: userAgent || undefined,
    })

    // TODO: Send email notification to sales team
    // TODO: Send confirmation email to customer

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been received. We will contact you shortly.',
      inquiryId: inquiry.id,
    })

  } catch (error) {
    console.error('Contact inquiry error:', error)
    return NextResponse.json(
      { error: 'Failed to submit inquiry. Please try again.' },
      { status: 500 }
    )
  }
}

// For Pages Router (pages/api/contact.ts)
export function handleContactInquiryPagesRouter(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, phone, message, propertyInterest, budget, timeline, inquiryType, source } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  submitContactInquiry({
    name,
    email,
    phone,
    message,
    propertyInterest,
    budget,
    timeline,
    inquiryType,
    source,
    referrer: req.headers.referer,
    ipAddress: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
    userAgent: req.headers['user-agent'],
  })
    .then((inquiry) => {
      res.status(200).json({
        success: true,
        message: 'Your inquiry has been received.',
        inquiryId: inquiry.id,
      })
    })
    .catch((error) => {
      console.error('Contact inquiry error:', error)
      res.status(500).json({ error: 'Failed to submit inquiry' })
    })
}
