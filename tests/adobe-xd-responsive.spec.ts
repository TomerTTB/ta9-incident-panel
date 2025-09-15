import { test, expect } from '../fixtures/pageFixtures';

/**
 * Adobe XD Prototype - Responsive Design Tests
 * 
 * Tests focused on responsive behavior across different viewport sizes.
 * These tests ensure the prototype works well on desktop, tablet, and mobile devices.
 */

test.describe('Adobe XD Prototype - Responsive Design', () => {
  
  test('should work on desktop viewport', async ({ adobeXDPage }) => {
    /**
     * Verifies the prototype displays correctly on large desktop screens (1920x1080).
     * Desktop users expect full functionality and optimal layout on wide screens.
     * This test ensures content is visible and properly arranged on desktop displays.
     */
    await adobeXDPage.loadPage();
    
    const responsiveResults = await adobeXDPage.testResponsiveBehavior();
    expect(responsiveResults.desktop).toBe(true);
  });

  test('should work on tablet viewport', async ({ adobeXDPage }) => {
    /**
     * Ensures the prototype is usable on tablet devices in portrait mode (768x1024).
     * Tablet users need touch-friendly interfaces with appropriate spacing and sizing.
     * This test validates that content adapts well to medium-sized screens.
     */
    await adobeXDPage.loadPage();
    
    const responsiveResults = await adobeXDPage.testResponsiveBehavior();
    expect(responsiveResults.tablet).toBe(true);
  });

  test('should work on mobile viewport', async ({ adobeXDPage }) => {
    /**
     * Confirms the prototype functions properly on mobile phone screens (375x667).
     * Mobile is often the primary device for users, so this is critical for success.
     * This test ensures content is readable and interactive on small screens.
     */
    await adobeXDPage.loadPage();
    
    const responsiveResults = await adobeXDPage.testResponsiveBehavior();
    expect(responsiveResults.mobile).toBe(true);
  });
});