#!/bin/bash

echo "=================================="
echo "  DATABASE STATUS CHECK"
echo "  Azure & Stone Luxury Real Estate"
echo "=================================="
echo ""

# Check Docker
echo "1. Docker Status:"
if docker ps > /dev/null 2>&1; then
    echo "   ✅ Docker is running"
else
    echo "   ❌ Docker is not running"
    exit 1
fi
echo ""

# Check PostgreSQL Container
echo "2. PostgreSQL Container:"
if docker ps | grep -q azure-stone-postgres; then
    echo "   ✅ Container 'azure-stone-postgres' is running"
    docker ps | grep azure-stone-postgres | awk '{print "   Port:", $NF}'
else
    echo "   ❌ Container 'azure-stone-postgres' is not running"
    echo "   Run: npm run db:start"
    exit 1
fi
echo ""

# Check Database Connection
echo "3. Database Connection:"
if docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -c "SELECT 1" > /dev/null 2>&1; then
    echo "   ✅ Database 'azure_stone_db' is accessible"
else
    echo "   ❌ Cannot connect to database"
    exit 1
fi
echo ""

# Check Tables
echo "4. Database Tables:"
TABLE_COUNT=$(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';" | tr -d ' ')
echo "   ✅ Found $TABLE_COUNT tables"
echo ""

# List Tables
echo "5. Tables Created:"
docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -c "\dt" | tail -n +4 | head -n -2 | awk '{print "   •", $2}'
echo ""

# Check Record Counts
echo "6. Current Record Counts:"
echo "   • Contact Inquiries: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM contact_inquiries;" | tr -d ' ')"
echo "   • Viewing Requests: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM property_viewing_requests;" | tr -d ' ')"
echo "   • Newsletter Subscribers: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM newsletter_subscribers;" | tr -d ' ')"
echo "   • Valuation Requests: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM property_valuation_requests;" | tr -d ' ')"
echo "   • Investment Inquiries: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM investment_inquiries;" | tr -d ' ')"
echo "   • Page Views: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM page_views;" | tr -d ' ')"
echo "   • Callback Requests: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM callback_requests;" | tr -d ' ')"
echo "   • VIP Registrations: $(docker exec azure-stone-postgres psql -U postgres -d azure_stone_db -t -c "SELECT COUNT(*) FROM vip_client_registrations;" | tr -d ' ')"
echo ""

# Check Environment Variables
echo "7. Environment Configuration:"
if [ -f .env ]; then
    echo "   ✅ .env file exists"
    if grep -q "DATABASE_URL" .env; then
        echo "   ✅ DATABASE_URL is configured"
    else
        echo "   ❌ DATABASE_URL not found in .env"
    fi
else
    echo "   ❌ .env file not found"
fi
echo ""

# Check Prisma
echo "8. Prisma Setup:"
if [ -f "prisma/schema.prisma" ]; then
    echo "   ✅ Prisma schema exists"
else
    echo "   ❌ Prisma schema not found"
fi

if [ -d "node_modules/@prisma/client" ]; then
    echo "   ✅ Prisma Client installed"
else
    echo "   ❌ Prisma Client not installed"
fi
echo ""

echo "=================================="
echo "  ✅ DATABASE INFRASTRUCTURE READY"
echo "=================================="
echo ""
echo "Next Steps:"
echo "  • View data: npm run db:studio"
echo "  • Check tables: npm run db:check"
echo "  • Stop database: npm run db:stop"
echo ""
