import { test, expect } from '../fixtures/pageFixtures';

/**
 * Adobe XD Prototype - Content Validation Tests
 * 
 * Tests focused on page content validation and structure.
 * These tests ensure the prototype has meaningful content for users.
 */

test.describe('Adobe XD Prototype - Content Validation', () => {

  test('should have page content', async ({ adobeXDPage }) => {
    /**
     * Verifies that the prototype contains visible text and content for users to read.
     * This test ensures the page is not empty and has meaningful content that users can interact with.
     * Validates both the presence of content and that it has a reasonable length.
     */
    await adobeXDPage.loadPage();

    const contentValidation = await adobeXDPage.validatePageContent();
    expect(contentValidation.hasContent).toBe(true);
    expect(contentValidation.textContentLength).toBeGreaterThan(0);
  });

  test('should have interactive elements', async ({ adobeXDPage }) => {
    /**
     * Ensures the prototype includes buttons, links, or other interactive components.
     * Interactive elements are essential for user engagement and prototype functionality.
     * This test counts clickable elements like buttons, links, and form controls.
     */
    await adobeXDPage.loadPage();

    const contentValidation = await adobeXDPage.validatePageContent();
    expect(contentValidation.interactiveElementsCount).toBeGreaterThan(0);
  });

  test('should have content elements', async ({ adobeXDPage }) => {
    /**
     * Confirms the presence of structural content like divs, sections, and containers.
     * These elements provide the basic structure and layout of the prototype.
     * A well-structured prototype should have multiple content containers.
     */
    await adobeXDPage.loadPage();

    const contentValidation = await adobeXDPage.validatePageContent();
    expect(contentValidation.contentElementsCount).toBeGreaterThan(0);
  });

  test('should pass overall content validation', async ({ adobeXDPage }) => {
    /**
     * Comprehensive check that the prototype has all necessary content components.
     * This is a high-level validation that combines all content checks into one result.
     * Ensures the prototype is complete and ready for user testing.
     */
    await adobeXDPage.loadPage();

    const contentValidation = await adobeXDPage.validatePageContent();
    expect(contentValidation.validationPassed).toBe(true);
  });
});