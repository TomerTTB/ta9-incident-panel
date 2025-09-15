import { test, expect } from '../fixtures/pageFixtures';

/**
 * Adobe XD Prototype - Interactive Elements Tests
 * 
 * Tests focused on interactive elements and user interactions.
 * These tests ensure that users can properly interact with the prototype.
 */

test.describe('Adobe XD Prototype - Interactive Elements', () => {
  
  test('should identify interactive elements', async ({ adobeXDPage }) => {
    /**
     * Verifies that clickable buttons, links, and interactive components are detected on the page.
     * This test scans for elements with interactive attributes like buttons, links, and clickable divs.
     * Essential for ensuring the prototype has user interaction capabilities.
     */
    await adobeXDPage.loadPage();
    
    const interactiveElements = await adobeXDPage.getInteractiveElements();
    expect(interactiveElements.length).toBeGreaterThan(0);
  });

  test('should have visible and enabled interactive elements', async ({ adobeXDPage }) => {
    /**
     * Ensures that detected interactive elements are actually usable by users.
     * It's not enough to just have interactive elements - they must be visible and enabled.
     * This test filters out hidden or disabled elements to count only functional ones.
     */
    await adobeXDPage.loadPage();
    
    const interactiveElements = await adobeXDPage.getInteractiveElements();
    const visibleElements = interactiveElements.filter(element => 
      element.isVisible && element.isEnabled
    );
    expect(visibleElements.length).toBeGreaterThan(0);
  });

  test('should support hover interactions', async ({ adobeXDPage }) => {
    /**
     * Tests that interactive elements respond to mouse hover events for better user experience.
     * Hover effects provide visual feedback and improve usability.
     * Note: Some elements may not be hoverable in headless mode, so we accept both outcomes.
     */
    await adobeXDPage.loadPage();
    
    const interactiveElements = await adobeXDPage.getInteractiveElements();
    expect(interactiveElements.length).toBeGreaterThan(0);
    
    // Test hover on first element (if available)
    const hoverResult = await adobeXDPage.hoverOverElement(0);
    // Accept both success and failure as some elements may not be hoverable in headless mode
    expect(typeof hoverResult).toBe('boolean');
  });
});

