import { test as base, Page } from '@playwright/test';
import { AdobeXDPage } from '../pages/AdobeXDPage';

/**
 * Custom fixtures for page objects and test utilities.
 * 
 * This module extends Playwright's base test with custom fixtures
 * that provide pre-configured page objects following the Page Object Model pattern.
 */

// Define the types for our fixtures
type PageFixtures = {
  adobeXDPage: AdobeXDPage;
};

/**
 * Extended test with custom page object fixtures
 */
export const test = base.extend<PageFixtures>({
  /**
   * Adobe XD Page fixture
   * Provides a pre-configured AdobeXDPage instance for each test
   */
  adobeXDPage: async ({ page }, use) => {
    // Create the page object instance
    const adobeXDPage = new AdobeXDPage(page);
    
    // Setup: Configure page for testing
    await page.setDefaultTimeout(30000);
    await page.setDefaultNavigationTimeout(30000);
    
    // Only log critical browser errors, filter out common network errors
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Filter out common network errors that don't affect functionality
        if (!text.includes('ERR_HTTP2_PROTOCOL_ERROR') && 
            !text.includes('Failed to load resource') &&
            !text.includes('net::ERR_')) {
          console.error(`Browser Error: ${text}`);
        }
      }
    });
    
    // Only log critical page errors
    page.on('pageerror', (error) => {
      console.error(`Page Error: ${error.message}`);
    });
    
    // Provide the page object to the test
    await use(adobeXDPage);
  }
});

/**
 * Export expect from Playwright for convenience
 */
export { expect } from '@playwright/test';