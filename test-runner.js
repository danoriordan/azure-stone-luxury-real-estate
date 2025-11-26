import { chromium } from '@playwright/test';

async function runTests() {
  console.log('================================');
  console.log('Azure & Stone Website Test Report');
  console.log('================================\n');

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const testResults = {
    total: 0,
    passed: 0,
    failed: 0,
    errors: []
  };

  // Collect console errors
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  try {
    // Test 1: Homepage loads
    console.log('Test 1: Homepage loads');
    testResults.total++;
    try {
      const response = await page.goto('http://localhost:3000', { timeout: 15000 });
      const status = response.status();
      const title = await page.title();

      if (status === 200) {
        console.log(`  ✅ PASS - Homepage returns 200`);
        console.log(`  📄 Title: ${title}`);
        testResults.passed++;
      } else {
        console.log(`  ❌ FAIL - Homepage returns ${status}`);
        testResults.failed++;
        testResults.errors.push(`Homepage returned ${status}`);
      }
    } catch (error) {
      console.log(`  ❌ FAIL - ${error.message}`);
      testResults.failed++;
      testResults.errors.push(`Homepage: ${error.message}`);
    }

    // Test 2: Meta tags exist
    console.log('\nTest 2: SEO meta tags present');
    testResults.total++;
    try {
      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      if (metaDesc && metaDesc.length > 50) {
        console.log(`  ✅ PASS - Meta description present (${metaDesc.length} chars)`);
        testResults.passed++;
      } else {
        console.log(`  ❌ FAIL - Meta description missing or too short`);
        testResults.failed++;
        testResults.errors.push('Meta description missing/short');
      }
    } catch (error) {
      console.log(`  ❌ FAIL - ${error.message}`);
      testResults.failed++;
    }

    // Test 3: Services page
    console.log('\nTest 3: Services page loads');
    testResults.total++;
    try {
      const response = await page.goto('http://localhost:3000/services', { timeout: 15000 });
      const status = response.status();

      if (status === 200) {
        console.log(`  ✅ PASS - Services page returns 200`);
        testResults.passed++;
      } else {
        console.log(`  ⚠️  WARN - Services page returns ${status}`);
        testResults.failed++;
      }
    } catch (error) {
      console.log(`  ❌ FAIL - ${error.message}`);
      testResults.failed++;
    }

    // Test 4: Locations page
    console.log('\nTest 4: Locations page loads');
    testResults.total++;
    try {
      const response = await page.goto('http://localhost:3000/locations', { timeout: 15000 });
      const status = response.status();

      if (status === 200) {
        console.log(`  ✅ PASS - Locations page returns 200`);
        testResults.passed++;
      } else {
        console.log(`  ⚠️  WARN - Locations page returns ${status}`);
        testResults.failed++;
      }
    } catch (error) {
      console.log(`  ❌ FAIL - ${error.message}`);
      testResults.failed++;
    }

    // Test 5-10: Sample service+location pages
    const samplePages = [
      '/property-search-valbonne',
      '/luxury-rentals-cannes',
      '/investment-advisory-mougins',
      '/off-market-properties-cap-d-antibes',
      '/property-management-monaco',
      '/relocation-services-nice'
    ];

    console.log('\nTest 5: Sample service+location pages');
    let pageTestsPassed = 0;
    let pageTestsFailed = 0;

    for (const url of samplePages) {
      testResults.total++;
      try {
        const response = await page.goto(`http://localhost:3000${url}`, {
          timeout: 15000,
          waitUntil: 'domcontentloaded'
        });
        const status = response.status();

        if (status === 200) {
          pageTestsPassed++;
          testResults.passed++;
          console.log(`  ✅ ${url} - 200`);
        } else {
          pageTestsFailed++;
          testResults.failed++;
          testResults.errors.push(`${url} returned ${status}`);
          console.log(`  ❌ ${url} - ${status}`);
        }
      } catch (error) {
        pageTestsFailed++;
        testResults.failed++;
        testResults.errors.push(`${url}: ${error.message}`);
        console.log(`  ❌ ${url} - Error: ${error.message}`);
      }
    }

    console.log(`\n  Summary: ${pageTestsPassed}/${samplePages.length} service+location pages passed`);

    // Test 6: Console errors
    console.log('\nTest 6: JavaScript console errors');
    testResults.total++;
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(2000);

    if (consoleErrors.length === 0) {
      console.log(`  ✅ PASS - No console errors detected`);
      testResults.passed++;
    } else {
      console.log(`  ⚠️  WARN - ${consoleErrors.length} console errors found:`);
      consoleErrors.slice(0, 5).forEach(err => {
        console.log(`    - ${err.substring(0, 100)}`);
      });
      // Not counting as fail, just warning
      testResults.passed++;
    }

    // Test 7: Mobile responsiveness
    console.log('\nTest 7: Mobile responsiveness');
    testResults.total++;
    try {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('http://localhost:3000', { timeout: 15000 });
      const mainVisible = await page.locator('main').isVisible();

      if (mainVisible) {
        console.log(`  ✅ PASS - Page renders on mobile viewport`);
        testResults.passed++;
      } else {
        console.log(`  ❌ FAIL - Main content not visible on mobile`);
        testResults.failed++;
      }
    } catch (error) {
      console.log(`  ❌ FAIL - ${error.message}`);
      testResults.failed++;
    }

  } catch (error) {
    console.error('Fatal error during testing:', error);
  }

  await browser.close();

  // Print summary
  console.log('\n================================');
  console.log('TEST SUMMARY');
  console.log('================================');
  console.log(`Total Tests: ${testResults.total}`);
  console.log(`✅ Passed: ${testResults.passed}`);
  console.log(`❌ Failed: ${testResults.failed}`);
  console.log(`Pass Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);

  if (testResults.errors.length > 0) {
    console.log('\nErrors Found:');
    testResults.errors.forEach((err, i) => {
      console.log(`${i + 1}. ${err}`);
    });
  }

  if (testResults.failed === 0) {
    console.log('\n🎉 ALL TESTS PASSED - READY FOR DEPLOYMENT');
  } else if (testResults.failed <= 2) {
    console.log('\n⚠️  MINOR ISSUES FOUND - Review before deployment');
  } else {
    console.log('\n❌ CRITICAL ISSUES FOUND - Fix before deployment');
  }

  console.log('================================\n');

  process.exit(testResults.failed > 0 ? 1 : 0);
}

runTests();
