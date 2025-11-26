#!/bin/bash

echo "================================="
echo "Azure & Stone Website Test Report"
echo "================================="
echo ""
echo "Starting tests at $(date)"
echo ""

# Check if server is running
echo "1. Checking if dev server is running on port 3000..."
if lsof -i :3000 > /dev/null 2>&1; then
  echo "   ✅ Dev server is running"
else
  echo "   ❌ Dev server is NOT running"
  echo "   Please run: npm run dev"
  exit 1
fi

# Test homepage
echo ""
echo "2. Testing homepage..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
if [ "$HTTP_CODE" == "200" ]; then
  echo "   ✅ Homepage returns 200"
else
  echo "   ❌ Homepage returns $HTTP_CODE"
fi

# Run Playwright tests
echo ""
echo "3. Running Playwright test suite..."
echo "   This may take 1-2 minutes..."
echo ""

npx playwright test --reporter=list

echo ""
echo "================================="
echo "Tests completed at $(date)"
echo "================================="
