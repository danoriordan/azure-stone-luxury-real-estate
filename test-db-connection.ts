/**
 * Database Connection Test Script
 *
 * Run with: npx tsx test-db-connection.ts
 */

import 'dotenv/config'
import { prisma } from './lib/db'
import { submitContactInquiry, submitViewingRequest, subscribeToNewsletter } from './lib/forms'

async function testDatabaseConnection() {
  console.log('🔍 Testing database connection...\n')

  try {
    // Test 1: Check database connection
    console.log('1️⃣  Testing database connection...')
    await prisma.$connect()
    console.log('✅ Database connected successfully\n')

    // Test 2: Count existing records
    console.log('2️⃣  Counting existing records...')
    const inquiriesCount = await prisma.contactInquiry.count()
    const viewingsCount = await prisma.propertyViewingRequest.count()
    const subscribersCount = await prisma.newsletterSubscriber.count()
    console.log(`   - Contact Inquiries: ${inquiriesCount}`)
    console.log(`   - Viewing Requests: ${viewingsCount}`)
    console.log(`   - Newsletter Subscribers: ${subscribersCount}\n`)

    // Test 3: Create sample contact inquiry
    console.log('3️⃣  Creating sample contact inquiry...')
    const inquiry = await submitContactInquiry({
      name: 'Test User',
      email: 'test@azureandstone.com',
      phone: '+33 6 12 34 56 78',
      message: 'I am interested in luxury villas in French Riviera',
      budget: '€5M - €10M',
      timeline: '3-6 months',
      inquiryType: 'buying',
    })
    console.log(`✅ Created inquiry with ID: ${inquiry.id}\n`)

    // Test 4: Create sample viewing request
    console.log('4️⃣  Creating sample viewing request...')
    const viewing = await submitViewingRequest({
      name: 'Test Viewer',
      email: 'viewer@azureandstone.com',
      phone: '+33 6 98 76 54 32',
      propertyName: 'Villa Monaco Sunshine',
      propertyAddress: 'Monaco, French Riviera',
      preferredDate: new Date('2025-12-01'),
      preferredTime: '14:00',
      numberOfPeople: 2,
    })
    console.log(`✅ Created viewing request with ID: ${viewing.id}\n`)

    // Test 5: Create sample newsletter subscriber
    console.log('5️⃣  Creating sample newsletter subscriber...')
    const subscriber = await subscribeToNewsletter({
      email: 'subscriber@azureandstone.com',
      firstName: 'Marie',
      lastName: 'Dubois',
      interests: ['villas', 'luxury', 'sea-view'],
      preferredLocations: ['French Riviera', 'Monaco', 'Cannes'],
      priceRange: '€3M - €8M',
    })
    console.log(`✅ Created subscriber with ID: ${subscriber.id}\n`)

    // Test 6: Query recent inquiries
    console.log('6️⃣  Fetching recent inquiries...')
    const recentInquiries = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 3,
    })
    console.log(`✅ Found ${recentInquiries.length} recent inquiries:`)
    recentInquiries.forEach((inq, idx) => {
      console.log(`   ${idx + 1}. ${inq.name} - ${inq.email} (${inq.status})`)
    })
    console.log()

    // Test 7: Cleanup test data
    console.log('7️⃣  Cleaning up test data...')
    await prisma.contactInquiry.delete({ where: { id: inquiry.id } })
    await prisma.propertyViewingRequest.delete({ where: { id: viewing.id } })
    await prisma.newsletterSubscriber.delete({ where: { email: subscriber.email } })
    console.log('✅ Test data cleaned up\n')

    console.log('🎉 All database tests passed successfully!')
    console.log('✨ Database is ready for production use!\n')

  } catch (error) {
    console.error('❌ Database test failed:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// Run tests
testDatabaseConnection()
