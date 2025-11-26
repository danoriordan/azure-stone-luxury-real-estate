# DATABASE SETUP COMPLETE ✅

## Azure & Stone Luxury Real Estate - Database Infrastructure

---

## Setup Summary

The complete database infrastructure for Azure & Stone luxury real estate website has been successfully set up and is **READY FOR USE**.

---

## What Was Set Up

### 1. Local PostgreSQL Database (Docker)

- **Container Name**: `azure-stone-postgres`
- **Database Name**: `azure_stone_db`
- **Port**: 5432 (mapped to host)
- **User**: postgres
- **Password**: localdev123
- **Status**: ✅ Running and accessible

### 2. Database Schema (8 Tables Created)

All tables have been created and are ready to store data:

1. **contact_inquiries** - Contact form submissions (17 fields, 3 indexes)
2. **property_viewing_requests** - Property viewing bookings (18 fields, 3 indexes)
3. **newsletter_subscribers** - Email subscribers (13 fields, 2 indexes)
4. **property_valuation_requests** - Property valuation requests (20 fields, 2 indexes)
5. **investment_inquiries** - Investment property inquiries (15 fields, 2 indexes)
6. **page_views** - Website analytics (12 fields, 3 indexes)
7. **callback_requests** - Callback scheduling (12 fields, 2 indexes)
8. **vip_client_registrations** - VIP client program (17 fields, 2 indexes)

**Total Fields**: 124 fields across 8 tables
**Total Indexes**: 19 indexes for query optimization

### 3. Prisma ORM Configuration

- **Version**: Prisma 7.0.1 with PostgreSQL adapter
- **Schema**: `/Users/danorioran/AzureStone/astone-search/prisma/schema.prisma`
- **Client**: Generated and ready to use
- **Configuration**: `/Users/danorioran/AzureStone/astone-search/prisma.config.ts`

### 4. Helper Functions and API Examples

Created comprehensive helper functions for all operations:

**File**: `/Users/danorioran/AzureStone/astone-search/lib/db.ts`
- Prisma Client singleton with connection pooling

**File**: `/Users/danorioran/AzureStone/astone-search/lib/forms.ts`
- `submitContactInquiry()` - Create contact inquiries
- `submitViewingRequest()` - Create viewing requests
- `subscribeToNewsletter()` - Newsletter subscriptions
- `submitValuationRequest()` - Valuation requests
- `submitInvestmentInquiry()` - Investment inquiries
- `submitCallbackRequest()` - Callback requests
- `submitVIPRegistration()` - VIP registrations
- `trackPageView()` - Analytics tracking
- `getRecentInquiries()` - Query inquiries
- `getInquiriesByStatus()` - Filter by status
- `updateInquiryStatus()` - Update inquiry status

**API Route Examples**:
- `/Users/danorioran/AzureStone/astone-search/api-examples/contact-inquiry.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/viewing-request.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/newsletter-subscribe.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/valuation-request.ts`

### 5. Environment Configuration

**Local Development**: `/Users/danorioran/AzureStone/astone-search/.env`
```
DATABASE_URL="postgresql://postgres:localdev123@localhost:5432/azure_stone_db?schema=public"
```

**Production Template**: `/Users/danorioran/AzureStone/astone-search/.env.production.example`
```
DATABASE_URL="postgresql://username:password@host:port/azure_stone_db?schema=public&sslmode=require"
```

### 6. NPM Scripts

Added convenient scripts to `package.json`:

```bash
npm run db:start     # Start PostgreSQL container
npm run db:stop      # Stop PostgreSQL container
npm run db:reset     # Reset database (WARNING: deletes all data)
npm run db:studio    # Open Prisma Studio (visual database browser)
npm run db:generate  # Regenerate Prisma Client
npm run db:check     # Check database tables
```

### 7. Documentation

Created comprehensive documentation:

- **DATABASE_SETUP.md** - Complete setup guide with examples
- **check-database-status.sh** - Status check script

---

## Current Status

```
✅ Docker running
✅ PostgreSQL container running (azure-stone-postgres)
✅ Database accessible (azure_stone_db)
✅ 8 tables created with proper indexes
✅ Prisma ORM configured
✅ Prisma Client generated
✅ Helper functions created
✅ API route examples provided
✅ Environment variables configured
✅ .gitignore updated (protects sensitive files)
✅ NPM scripts added
✅ Documentation complete
```

**Current Record Counts** (all tables empty and ready):
- Contact Inquiries: 0
- Viewing Requests: 0
- Newsletter Subscribers: 0
- Valuation Requests: 0
- Investment Inquiries: 0
- Page Views: 0
- Callback Requests: 0
- VIP Registrations: 0

---

## Quick Start Guide

### Start the Database
```bash
npm run db:start
```

### View Database in Browser
```bash
npm run db:studio
# Opens http://localhost:5555
```

### Check Status
```bash
./check-database-status.sh
```

### Using in Code

**Example 1: Submit Contact Inquiry**
```typescript
import { submitContactInquiry } from './lib/forms'

const inquiry = await submitContactInquiry({
  name: 'Jane Smith',
  email: 'jane@example.com',
  phone: '+33 6 12 34 56 78',
  message: 'Interested in luxury villas',
  budget: '€5M - €10M',
  timeline: '3-6 months',
  inquiryType: 'buying',
})
```

**Example 2: Track Page View**
```typescript
import { trackPageView } from './lib/forms'

await trackPageView({
  pageUrl: '/properties/villa-monaco',
  pageType: 'property',
  propertyId: 'villa-123',
  sessionId: 'abc123',
})
```

**Example 3: Direct Prisma Query**
```typescript
import { prisma } from './lib/db'

const inquiries = await prisma.contactInquiry.findMany({
  where: { status: 'new' },
  orderBy: { createdAt: 'desc' },
  take: 10,
})
```

---

## Integration with NextJS

### App Router (NextJS 13+)

Create file: `app/api/contact/route.ts`
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { submitContactInquiry } from '@/lib/forms'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const inquiry = await submitContactInquiry(body)
  return NextResponse.json({ success: true, inquiryId: inquiry.id })
}
```

### Pages Router (NextJS 12 and earlier)

Create file: `pages/api/contact.ts`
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

## Production Deployment

### Option 1: Digital Ocean Managed PostgreSQL

1. Install and authenticate doctl CLI:
   ```bash
   brew install doctl  # macOS
   doctl auth init
   ```

2. Create managed database:
   ```bash
   doctl databases create azure-stone-db \
     --engine pg \
     --version 15 \
     --region nyc3 \
     --size db-s-1vcpu-1gb
   ```

3. Get connection string:
   ```bash
   doctl databases connection <database-id>
   ```

4. Set environment variable in your deployment platform

5. Run SQL to create tables:
   ```bash
   # Copy create_tables.sql from /tmp/create_tables.sql to production
   psql -h <host> -U <user> -d azure_stone_db -f create_tables.sql
   ```

**Cost**: $15/month (includes automatic backups, monitoring, scaling)

### Option 2: Other Providers

The setup works with any PostgreSQL provider:
- **Supabase** (free tier available)
- **Railway** (free tier available)
- **Neon** (serverless PostgreSQL)
- **AWS RDS**
- **Heroku Postgres**

---

## Maintenance Commands

### View All Tables
```bash
npm run db:check
```

### Access Database CLI
```bash
docker exec -it azure-stone-postgres psql -U postgres -d azure_stone_db
```

### Backup Database
```bash
docker exec azure-stone-postgres pg_dump -U postgres azure_stone_db > backup.sql
```

### Restore Database
```bash
docker exec -i azure-stone-postgres psql -U postgres -d azure_stone_db < backup.sql
```

### Stop Database
```bash
npm run db:stop
```

### Restart Database
```bash
npm run db:start
```

---

## Files Created

### Core Files
- `/Users/danorioran/AzureStone/astone-search/prisma/schema.prisma` - Database schema
- `/Users/danorioran/AzureStone/astone-search/prisma.config.ts` - Prisma configuration
- `/Users/danorioran/AzureStone/astone-search/.env` - Environment variables
- `/Users/danorioran/AzureStone/astone-search/.env.production.example` - Production template

### Helper Files
- `/Users/danorioran/AzureStone/astone-search/lib/db.ts` - Prisma client
- `/Users/danorioran/AzureStone/astone-search/lib/forms.ts` - Form handlers

### API Examples
- `/Users/danorioran/AzureStone/astone-search/api-examples/contact-inquiry.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/viewing-request.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/newsletter-subscribe.ts`
- `/Users/danorioran/AzureStone/astone-search/api-examples/valuation-request.ts`

### Documentation
- `/Users/danorioran/AzureStone/astone-search/DATABASE_SETUP.md` - Complete guide
- `/Users/danorioran/AzureStone/astone-search/check-database-status.sh` - Status checker
- `/Users/danorioran/AzureStone/astone-search/DATABASE_SETUP_COMPLETE.md` - This file

### Test Files
- `/Users/danorioran/AzureStone/astone-search/test-db-connection.ts` - Connection tests

---

## Dependencies Installed

```json
{
  "dependencies": {
    "uuid": "^13.0.0",
    "@prisma/adapter-pg": "latest",
    "pg": "latest"
  },
  "devDependencies": {
    "@prisma/client": "^7.0.1",
    "@types/node": "^24.10.1",
    "@types/uuid": "^10.0.0",
    "@types/pg": "latest",
    "dotenv": "^17.2.3",
    "prisma": "^7.0.1",
    "typescript": "^5.9.3",
    "ts-node": "^10.9.2",
    "tsx": "^4.20.6"
  }
}
```

---

## Security Notes

✅ `.env` files excluded from git (in .gitignore)
✅ Strong passwords should be used in production
✅ SSL required for production connections
✅ No sensitive data committed to repository
✅ Production connection strings stored securely

---

## Next Steps for Integration

1. **In your NextJS app**, copy the API route examples to your `app/api/` or `pages/api/` directory

2. **Import helper functions** wherever you need database operations:
   ```typescript
   import { submitContactInquiry } from '@/lib/forms'
   ```

3. **Use Prisma Studio** to view and manage data during development:
   ```bash
   npm run db:studio
   ```

4. **Deploy to production** and set DATABASE_URL environment variable

5. **Run SQL script** on production database to create tables

---

## Support & Troubleshooting

### Database Won't Start
```bash
docker ps -a  # Check container status
docker logs azure-stone-postgres  # Check logs
npm run db:start  # Restart
```

### Connection Issues
```bash
./check-database-status.sh  # Run diagnostics
```

### Prisma Issues
```bash
npm run db:generate  # Regenerate client
rm -rf node_modules && npm install  # Reinstall
```

---

## Summary

**DATABASE INFRASTRUCTURE STATUS**: ✅ COMPLETE AND OPERATIONAL

- Local PostgreSQL running in Docker
- 8 comprehensive tables created with proper indexes
- Prisma ORM configured and ready to use
- Helper functions for all operations
- API route examples provided
- Complete documentation
- Easy-to-use NPM scripts
- Production-ready with clear deployment path

**The database is ready to receive data from your Azure & Stone luxury real estate website!**

---

*Setup completed on: 2025-11-26*
*Project: Azure & Stone Luxury Real Estate*
*Database: azure_stone_db*
*PostgreSQL Version: 15*
*Prisma Version: 7.0.1*
