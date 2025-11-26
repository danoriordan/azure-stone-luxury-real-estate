# Database Setup Documentation
## Azure & Stone Luxury Real Estate - PostgreSQL & Prisma ORM

---

## Overview

This document describes the complete database infrastructure setup for the Azure & Stone luxury real estate website. The setup includes:

- **Local Development**: PostgreSQL 15 running in Docker
- **ORM**: Prisma for type-safe database operations
- **Schema**: 8 comprehensive tables for managing luxury real estate inquiries and analytics

---

## Database Architecture

### Tables

1. **contact_inquiries** - General contact form submissions from buyers/sellers
2. **property_viewing_requests** - Property tour and viewing bookings
3. **newsletter_subscribers** - Email marketing subscribers with preferences
4. **property_valuation_requests** - Property valuation requests from sellers
5. **investment_inquiries** - Investment property inquiries
6. **page_views** - Website analytics and page tracking
7. **callback_requests** - Quick callback scheduling
8. **vip_client_registrations** - VIP client registrations for exclusive access

---

## Local Development Setup

### Prerequisites

- Docker Desktop installed and running
- Node.js (v18+) and npm installed

### Database Connection

**Local PostgreSQL Container:**
- Container Name: `azure-stone-postgres`
- Database: `azure_stone_db`
- User: `postgres`
- Password: `localdev123`
- Port: `5432`
- Connection String: `postgresql://postgres:localdev123@localhost:5432/azure_stone_db`

### Quick Start Commands

```bash
# Start the PostgreSQL container
npm run db:start

# Check if database tables exist
npm run db:check

# Open Prisma Studio (visual database browser)
npm run db:studio

# Stop the database
npm run db:stop
```

---

## Prisma ORM

### Configuration Files

- **prisma/schema.prisma** - Database schema definition
- **prisma.config.ts** - Prisma configuration
- **.env** - Environment variables (DATABASE_URL)

### Prisma Commands

```bash
# Generate Prisma Client (after schema changes)
npm run db:generate

# Open Prisma Studio
npx prisma studio

# Reset database (WARNING: deletes all data)
npm run db:reset
```

---

## Using the Database in Your Code

### Basic Usage

```typescript
import { prisma } from './lib/db'

// Create a new contact inquiry
const inquiry = await prisma.contactInquiry.create({
  data: {
    id: 'unique-id',
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Interested in Villa Monaco',
    status: 'new',
  }
})

// Find all inquiries
const inquiries = await prisma.contactInquiry.findMany({
  where: { status: 'new' },
  orderBy: { createdAt: 'desc' },
})

// Update inquiry status
await prisma.contactInquiry.update({
  where: { id: inquiry.id },
  data: { status: 'contacted' },
})
```

### Helper Functions

The project includes pre-built helper functions in `lib/forms.ts`:

```typescript
import {
  submitContactInquiry,
  submitViewingRequest,
  subscribeToNewsletter,
  submitValuationRequest,
  submitInvestmentInquiry,
  submitCallbackRequest,
  submitVIPRegistration,
  trackPageView,
} from './lib/forms'

// Submit contact inquiry
const inquiry = await submitContactInquiry({
  name: 'Jane Smith',
  email: 'jane@example.com',
  message: 'Interested in luxury properties',
  budget: '€5M - €10M',
  timeline: '3-6 months',
})
```

---

## API Routes

Example API routes are provided in the `api-examples/` directory:

1. **contact-inquiry.ts** - Contact form submission
2. **viewing-request.ts** - Property viewing bookings
3. **newsletter-subscribe.ts** - Newsletter subscriptions
4. **valuation-request.ts** - Property valuation requests

### Using in NextJS

For **App Router** (app/api/contact/route.ts):
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { submitContactInquiry } from '@/lib/forms'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const inquiry = await submitContactInquiry(body)
  return NextResponse.json({ success: true, inquiryId: inquiry.id })
}
```

For **Pages Router** (pages/api/contact.ts):
```typescript
import type { NextApiRequest, NextApiResponse } from 'next'
import { submitContactInquiry } from '@/lib/forms'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const inquiry = await submitContactInquiry(req.body)
  res.status(200).json({ success: true, inquiryId: inquiry.id })
}
```

---

## Data Models

### ContactInquiry

Captures general inquiries from potential buyers or sellers.

**Key Fields:**
- `name`, `email`, `phone` - Contact information
- `message` - Inquiry message
- `propertyInterest` - Specific property of interest
- `budget`, `timeline` - Purchase/sale criteria
- `status` - Tracking status (new, contacted, qualified, viewing-scheduled, closed)
- `assignedTo` - Assigned sales agent

### PropertyViewingRequest

Manages property tour and viewing appointments.

**Key Fields:**
- `propertyId`, `propertyName`, `propertyAddress` - Property details
- `preferredDate`, `preferredTime` - Viewing preferences
- `alternativeDate`, `alternativeTime` - Backup options
- `numberOfPeople` - Group size
- `requiresTranslator` - Language support needed
- `status` - Request status (pending, confirmed, completed, cancelled)

### NewsletterSubscriber

Email marketing subscribers with detailed preferences.

**Key Fields:**
- `email` - Subscriber email (unique)
- `interests` - Array (e.g., ["villas", "apartments", "investment"])
- `preferredLocations` - Array (e.g., ["French Riviera", "Monaco"])
- `priceRange` - Budget range
- `active` - Subscription status
- `marketingConsent` - GDPR compliance

### PropertyValuationRequest

Property valuation requests from sellers.

**Key Fields:**
- `propertyAddress`, `propertyType` - Property identification
- `estimatedSize`, `bedrooms`, `bathrooms` - Property specs
- `hasSeaView`, `hasPool`, `hasGarden` - Luxury features
- `urgency` - Urgency level
- `status` - Request status (pending, scheduled, valued, listed)
- `estimatedValue` - Valuation result

### InvestmentInquiry

Investment property inquiries from institutional or serious investors.

**Key Fields:**
- `investmentBudget` - Available capital
- `preferredType` - Investment types (rental, development, commercial)
- `locations` - Target locations
- `expectedReturn`, `timeframe` - Investment criteria
- `experience` - Investor experience level

### PageView

Analytics for tracking visitor behavior.

**Key Fields:**
- `pageUrl`, `pageType` - Page identification
- `propertyId` - If viewing a property page
- `referrer`, `userAgent`, `ipAddress` - Visitor metadata
- `sessionId` - Session tracking

### CallbackRequest

Quick callback scheduling for urgent inquiries.

**Key Fields:**
- `phone` - Contact number
- `bestTimeToCall` - Preferred callback time
- `preferredLanguage` - Language preference
- `subject` - Call topic
- `status` - Status (pending, called, completed)

### VIPClientRegistration

VIP client program registrations for ultra-high-net-worth individuals.

**Key Fields:**
- `budget` - Investment capacity
- `propertyTypes`, `locations` - Preferences
- `privateViewings`, `exclusiveListings`, `conciergeService` - VIP benefits
- `approved` - Approval status
- `assignedAgent` - Dedicated agent

---

## Environment Variables

### Local Development (.env)

```bash
DATABASE_URL="postgresql://postgres:localdev123@localhost:5432/azure_stone_db?schema=public"
```

### Production (.env.production)

```bash
DATABASE_URL="postgresql://username:password@host:port/azure_stone_db?schema=public&sslmode=require"
NODE_ENV="production"
```

---

## Viewing Data

### Prisma Studio

The easiest way to view and edit data:

```bash
npm run db:studio
```

Opens a browser at `http://localhost:5555` with a visual database browser.

### Direct SQL Access

```bash
# Access PostgreSQL CLI
docker exec -it azure-stone-postgres psql -U postgres -d azure_stone_db

# List all tables
\dt

# View contact inquiries
SELECT * FROM contact_inquiries ORDER BY created_at DESC LIMIT 10;

# Count inquiries by status
SELECT status, COUNT(*) FROM contact_inquiries GROUP BY status;

# Exit
\q
```

---

## Production Deployment

### Digital Ocean Managed PostgreSQL (Recommended)

1. **Provision Database:**
   ```bash
   # Install doctl CLI (if not installed)
   brew install doctl  # macOS

   # Authenticate
   doctl auth init

   # Create managed database
   doctl databases create azure-stone-db \
     --engine pg \
     --version 15 \
     --region nyc3 \
     --size db-s-1vcpu-1gb \
     --num-nodes 1
   ```

2. **Get Connection Details:**
   ```bash
   doctl databases connection <database-id>
   ```

3. **Set Environment Variable:**
   Add `DATABASE_URL` to your production environment (Vercel, Digital Ocean App Platform, etc.)

4. **Run Migrations:**
   ```bash
   DATABASE_URL="production-url" npx prisma db push
   ```

### Other Providers

The setup works with any PostgreSQL provider:
- **Supabase** - https://supabase.com (includes free tier)
- **Railway** - https://railway.app (includes free tier)
- **Neon** - https://neon.tech (serverless PostgreSQL)
- **AWS RDS** - https://aws.amazon.com/rds/postgresql/
- **Heroku Postgres** - https://www.heroku.com/postgres

---

## Backup and Maintenance

### Local Backup

```bash
# Backup entire database
docker exec azure-stone-postgres pg_dump -U postgres azure_stone_db > backup.sql

# Restore from backup
docker exec -i azure-stone-postgres psql -U postgres -d azure_stone_db < backup.sql
```

### Production Backup

Digital Ocean Managed PostgreSQL includes:
- Automatic daily backups (retained for 7 days)
- Point-in-time recovery
- Read replicas (for scaling)

---

## Troubleshooting

### Database Container Not Starting

```bash
# Check if container exists
docker ps -a | grep azure-stone-postgres

# Remove and recreate
docker rm azure-stone-postgres
npm run db:start
```

### Connection Refused

```bash
# Check if Docker is running
docker ps

# Check if port 5432 is available
lsof -i :5432

# Restart container
docker restart azure-stone-postgres
```

### Prisma Client Errors

```bash
# Regenerate Prisma Client
npm run db:generate

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Security Best Practices

1. **Never commit .env files** - Already in .gitignore
2. **Use strong passwords in production** - Generate with: `openssl rand -base64 32`
3. **Enable SSL in production** - Add `?sslmode=require` to DATABASE_URL
4. **Restrict database access** - Configure firewall rules
5. **Regular backups** - Automate production backups
6. **Monitor query performance** - Use Prisma logging in development

---

## Cost Estimate

### Local Development
- **Free** - Docker PostgreSQL

### Production (Digital Ocean)
- **Basic**: $15/month - 1GB RAM, 10GB storage, 25 connections
- **Standard**: $60/month - 4GB RAM, 115GB storage, 97 connections
- **Premium**: Custom pricing for high-availability clusters

---

## Support

For issues or questions:
1. Check Prisma documentation: https://www.prisma.io/docs
2. PostgreSQL documentation: https://www.postgresql.org/docs/
3. Review error logs: `docker logs azure-stone-postgres`

---

**Setup Complete!** Your database infrastructure is ready for the Azure & Stone luxury real estate website.
