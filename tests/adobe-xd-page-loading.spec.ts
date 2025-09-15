import { test, expect } from '../fixtures/pageFixtures';
import { TestHelpers } from '../utils/TestHelpers';

/**
 * Adobe XD Prototype - Page Loading Tests
 * 
 * Tests focused on basic page loading functionality and initial validation.
 * These tests ensure the prototype is accessible and loads correctly.
 */

test.describe('Adobe XD Prototype - Page Loading', () => {
  
  test('should load the page successfully', async ({ adobeXDPage }) => {
    /**
     * Verifies that the Adobe XD prototype page loads without errors and displays content.
     * This is the most fundamental test - if the page doesn't load, nothing else will work.
     * Checks that the page navigation completes and basic content is visible.
     */
    await adobeXDPage.loadPage();
    const isPageLoaded = await adobeXDPage.verifyPageLoaded();
    expect(isPageLoaded).toBe(true);
  });

  test('should have valid URL structure', async ({ adobeXDPage, page }) => {
    /**
     * Ensures the page URL contains the expected Adobe XD domain and prototype ID.
     * This validates that we're testing the correct prototype and not a redirect or error page.
     * Confirms the URL includes 'xd.adobe.com' and the specific prototype identifier.
     */
    const testHelpers = new TestHelpers(page);
    await adobeXDPage.loadPage();
    
    const currentUrl = adobeXDPage.getCurrentUrl();
    const urlIsValid = testHelpers.validateUrl(currentUrl, [
      'xd.adobe.com',
      '0b1e0e68-be9f-4b48-96fa-2a4712032331-5e4d'
    ]);
    expect(urlIsValid).toBe(true);
  });

  test('should have a valid page title', async ({ adobeXDPage }) => {
    /**
     * Confirms that the page has a meaningful title for SEO and accessibility.
     * A proper page title is important for browser tabs, bookmarks, and screen readers.
     * The title should not be empty or just whitespace.
     */
    await adobeXDPage.loadPage();
    
    const pageTitle = await adobeXDPage.getPageTitle();
    expect(pageTitle).toBeTruthy();
    expect(pageTitle.trim().length).toBeGreaterThan(0);
  });
});