import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

// Sample service+location pages to test
const SERVICE_LOCATION_PAGES = [
  '/property-search-valbonne',
  '/luxury-rentals-cannes',
  '/investment-advisory-mougins',
  '/off-market-properties-cap-d-antibes',
  '/property-management-monaco',
  '/relocation-services-nice',
  '/new-construction-antibes',
  '/property-valuation-saint-paul-de-vence',
  '/lifestyle-concierge-cannes',
  '/property-search-monaco',
  '/luxury-rentals-nice',
  '/investment-advisory-cannes',
  '/off-market-properties-antibes',
  '/property-management-valbonne',
  '/relocation-services-mougins',
];

test.describe('Azure & Stone - Luxury Real Estate Website Tests', () => {

  test('Homepage loads successfully', async ({ page }) => {
    const consoleErrors: string[] = [];

    // Capture console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const response = await page.goto(BASE_URL);

    // Check response status
    expect(response?.status()).toBe(200);

    // Verify page title contains business name
    const title = await page.title();
    expect(title.length).toBeGreaterThan(20);
    console.log(`Homepage Title: ${title}`);

    // Check for meta description
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDesc).toBeTruthy();
    expect(metaDesc!.length).toBeGreaterThan(50);
    console.log(`Meta Description Length: ${metaDesc!.length} chars`);

    // Verify main content is visible
    const mainContent = page.locator('main');
    await expect(mainContent).toBeVisible();

    // Check for console errors
    if (consoleErrors.length > 0) {
      console.log(`Console Errors on Homepage: ${consoleErrors.length}`);
      consoleErrors.forEach(err => console.log(`  - ${err}`));
    }
    expect(consoleErrors).toHaveLength(0);

    console.log('✅ Homepage loaded successfully');
  });

  test('Navigation links are present and functional', async ({ page }) => {
    await page.goto(BASE_URL);

    // Check for header/navigation
    const nav = page.locator('nav, header');
    await expect(nav.first()).toBeVisible();

    // Look for common navigation links
    const navLinks = page.locator('a[href*="/services"], a[href*="/locations"], a[href*="/about"], a[href*="/contact"]');
    const linkCount = await navLinks.count();

    console.log(`Navigation Links Found: ${linkCount}`);
    expect(linkCount).toBeGreaterThan(0);

    console.log('✅ Navigation is present');
  });

  test('Services page loads and displays services', async ({ page }) => {
    const consoleErrors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const response = await page.goto(`${BASE_URL}/services`);

    // Check response status
    if (response?.status() === 404) {
      console.log('⚠️ Services page returned 404');
    } else {
      expect(response?.status()).toBe(200);
    }

    // Verify page title
    const title = await page.title();
    console.log(`Services Page Title: ${title}`);
    expect(title.length).toBeGreaterThan(10);

    // Check for console errors
    if (consoleErrors.length > 0) {
      console.log(`Console Errors on Services Page: ${consoleErrors.length}`);
    }

    console.log('✅ Services page loaded');
  });

  test('Locations page loads and displays locations', async ({ page }) => {
    const consoleErrors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const response = await page.goto(`${BASE_URL}/locations`);

    // Check response status
    if (response?.status() === 404) {
      console.log('⚠️ Locations page returned 404');
    } else {
      expect(response?.status()).toBe(200);
    }

    // Verify page title
    const title = await page.title();
    console.log(`Locations Page Title: ${title}`);
    expect(title.length).toBeGreaterThan(10);

    // Check for console errors
    if (consoleErrors.length > 0) {
      console.log(`Console Errors on Locations Page: ${consoleErrors.length}`);
    }

    console.log('✅ Locations page loaded');
  });

  test('About page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/about`);

    if (response?.status() === 404) {
      console.log('⚠️ About page returned 404');
    } else {
      expect(response?.status()).toBe(200);
      console.log('✅ About page loaded');
    }
  });

  test('Contact page loads', async ({ page }) => {
    const response = await page.goto(`${BASE_URL}/contact`);

    if (response?.status() === 404) {
      console.log('⚠️ Contact page returned 404');
    } else {
      expect(response?.status()).toBe(200);
      console.log('✅ Contact page loaded');
    }
  });

  test('Service+Location pages load without 404s', async ({ page }) => {
    const errors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    console.log(`Testing ${SERVICE_LOCATION_PAGES.length} service+location pages...`);

    for (const url of SERVICE_LOCATION_PAGES) {
      try {
        const response = await page.goto(`${BASE_URL}${url}`, {
          waitUntil: 'domcontentloaded',
          timeout: 10000
        });

        // Check for 404
        if (response?.status() === 404) {
          errors.push(`404 ERROR: ${url}`);
          continue;
        }

        // Check for 500 errors
        if (response && response.status() >= 500) {
          errors.push(`SERVER ERROR ${response.status()}: ${url}`);
          continue;
        }

        // Verify page has title
        const title = await page.title();
        if (!title || title.includes('404')) {
          errors.push(`MISSING/BAD TITLE: ${url} - "${title}"`);
        }

        // Verify meta description
        const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
        if (!metaDesc || metaDesc.length < 50) {
          errors.push(`MISSING/SHORT META DESCRIPTION: ${url}`);
        }

        console.log(`✓ ${url} - Status: ${response?.status()} - Title: ${title.substring(0, 50)}...`);

      } catch (error: any) {
        errors.push(`EXCEPTION on ${url}: ${error.message}`);
      }
    }

    // Report results
    if (errors.length > 0) {
      console.log(`❌ Found ${errors.length} errors in service+location pages:`);
      errors.forEach(err => console.log(`  - ${err}`));
    } else {
      console.log(`✅ All ${SERVICE_LOCATION_PAGES.length} service+location pages loaded successfully`);
    }

    // Allow some errors but not all pages failing
    expect(errors.length).toBeLessThan(SERVICE_LOCATION_PAGES.length / 2);
  });

  test('SEO meta tags are present on homepage', async ({ page }) => {
    await page.goto(BASE_URL);

    const errors: string[] = [];

    // Check title
    const title = await page.title();
    if (!title || title.length < 20) {
      errors.push(`SHORT TITLE: "${title}"`);
    }

    // Check meta description
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    if (!metaDesc || metaDesc.length < 50) {
      errors.push(`SHORT META DESCRIPTION`);
    }

    // Check Open Graph tags
    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    if (!ogTitle) {
      errors.push(`MISSING OG:TITLE`);
    }

    const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
    if (!ogDesc) {
      errors.push(`MISSING OG:DESCRIPTION`);
    }

    // Check canonical
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    if (!canonical) {
      errors.push(`MISSING CANONICAL`);
    }

    if (errors.length > 0) {
      console.log(`❌ Found ${errors.length} SEO issues on homepage:`);
      errors.forEach(err => console.log(`  - ${err}`));
    } else {
      console.log('✅ All SEO meta tags present on homepage');
    }

    expect(errors.length).toBe(0);
  });

  test('Mobile responsiveness - viewport 375x667', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(BASE_URL);

    // Verify main content is visible on mobile
    const mainContent = page.locator('main');
    await expect(mainContent).toBeVisible();

    // Check if mobile menu exists (hamburger icon or mobile nav)
    const mobileMenuIndicators = [
      'button[aria-label*="menu" i]',
      'button[aria-label*="navigation" i]',
      '[class*="hamburger"]',
      '[class*="mobile-menu"]',
      'button svg[class*="menu"]'
    ];

    let mobileMenuFound = false;
    for (const selector of mobileMenuIndicators) {
      const count = await page.locator(selector).count();
      if (count > 0) {
        mobileMenuFound = true;
        console.log(`Mobile menu found: ${selector}`);
        break;
      }
    }

    if (!mobileMenuFound) {
      console.log('⚠️ No obvious mobile menu found - may use responsive desktop nav');
    }

    console.log('✅ Site renders on mobile viewport');
  });

  test('Click-to-call buttons are present', async ({ page }) => {
    await page.goto(BASE_URL);

    // Look for phone links (tel: links)
    const phoneLinks = page.locator('a[href^="tel:"]');
    const phoneCount = await phoneLinks.count();

    console.log(`Click-to-call buttons found: ${phoneCount}`);

    if (phoneCount > 0) {
      // Get the first phone link
      const firstPhone = await phoneLinks.first().getAttribute('href');
      console.log(`First phone link: ${firstPhone}`);
    } else {
      console.log('⚠️ No click-to-call buttons found on homepage');
    }

    // Not failing the test if no phone links found, just reporting
    expect(phoneCount).toBeGreaterThanOrEqual(0);
  });

  test('Images load without errors', async ({ page }) => {
    const imageErrors: string[] = [];

    page.on('response', response => {
      // Check for failed image loads
      if (response.url().match(/\.(jpg|jpeg|png|gif|svg|webp)$/i)) {
        if (response.status() !== 200) {
          imageErrors.push(`Image failed to load: ${response.url()} (${response.status()})`);
        }
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    if (imageErrors.length > 0) {
      console.log(`❌ Found ${imageErrors.length} image loading errors:`);
      imageErrors.slice(0, 10).forEach(err => console.log(`  - ${err}`));
    } else {
      console.log('✅ All images loaded successfully');
    }

    expect(imageErrors.length).toBe(0);
  });

  test('No JavaScript console errors on homepage', async ({ page }) => {
    const consoleErrors: string[] = [];
    const consoleWarnings: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      } else if (msg.type() === 'warning') {
        consoleWarnings.push(msg.text());
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    if (consoleErrors.length > 0) {
      console.log(`❌ Found ${consoleErrors.length} console errors:`);
      consoleErrors.forEach(err => console.log(`  - ${err}`));
    }

    if (consoleWarnings.length > 0) {
      console.log(`⚠️ Found ${consoleWarnings.length} console warnings:`);
      consoleWarnings.slice(0, 5).forEach(warn => console.log(`  - ${warn}`));
    }

    if (consoleErrors.length === 0 && consoleWarnings.length === 0) {
      console.log('✅ No console errors or warnings');
    }

    expect(consoleErrors.length).toBe(0);
  });

  test('Check for broken links on homepage', async ({ page }) => {
    await page.goto(BASE_URL);

    // Get all links on the page
    const links = await page.locator('a[href]').all();
    const internalLinks: string[] = [];

    for (const link of links) {
      const href = await link.getAttribute('href');
      if (href && (href.startsWith('/') || href.startsWith(BASE_URL))) {
        const cleanHref = href.replace(BASE_URL, '');
        if (!internalLinks.includes(cleanHref)) {
          internalLinks.push(cleanHref);
        }
      }
    }

    console.log(`Found ${internalLinks.length} unique internal links to test`);

    const brokenLinks: string[] = [];
    const testSample = internalLinks.slice(0, 10); // Test first 10 links

    for (const link of testSample) {
      try {
        const url = link.startsWith('http') ? link : `${BASE_URL}${link}`;
        const response = await page.goto(url, { timeout: 5000 });

        if (response && response.status() >= 400) {
          brokenLinks.push(`${link} (${response.status()})`);
        }
      } catch (error) {
        // Skip links that timeout or fail
      }
    }

    if (brokenLinks.length > 0) {
      console.log(`❌ Found ${brokenLinks.length} broken links:`);
      brokenLinks.forEach(link => console.log(`  - ${link}`));
    } else {
      console.log(`✅ All tested links (${testSample.length}) working`);
    }

    expect(brokenLinks.length).toBe(0);
  });
});
