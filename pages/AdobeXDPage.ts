import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Adobe XD Page Object class for testing the Adobe XD prototype page.
 * 
 * This class encapsulates all interactions specific to the Adobe XD prototype page,
 * including element identification, user interactions, and content validation.
 */
export class AdobeXDPage extends BasePage {
  // Page URL
  private static readonly PAGE_URL = '/view/0b1e0e68-be9f-4b48-96fa-2a4712032331-5e4d/';

  // Page element locators
  private readonly locators = {
    body: () => this.page.locator('body'),
    mainContainer: () => this.page.locator('div, main, section').first(),
    loadingIndicator: () => this.page.locator('.loading, [data-cy="loading"], .spinner'),
    interactiveElements: () => this.page.locator('a, button, [role="button"], [onclick], [tabindex]'),
    clickableElements: () => this.page.locator('a, button, [role="button"], [onclick]'),
    contentElements: () => this.page.locator('div, section, article, main'),
    textElements: () => this.page.locator('p, span, div, h1, h2, h3, h4, h5, h6'),
    navigationButtons: () => this.page.locator('button, [role="button"], .btn, .button'),
    modalOverlay: () => this.page.locator('.modal, .overlay, [data-cy="modal"], [role="dialog"]'),
    closeButtons: () => this.page.locator('.close, [data-cy="close"], .modal-close, [aria-label*="close"]')
  };

  constructor(page: Page) {
    super(page, AdobeXDPage.PAGE_URL);
  }

  /**
   * Load the Adobe XD prototype page
   * @param timeout - Maximum time to wait for page load
   */
  async loadPage(timeout: number = 60000): Promise<void> {
    await this.navigateTo(timeout);
    await this.waitForPageLoad(timeout);
    
    // Wait for main content to be visible
    await this.locators.body().waitFor({ state: 'visible', timeout });
    
    // Wait for any loading indicators to disappear
    await this.waitForLoadingComplete(timeout);
  }

  /**
   * Verify that the page has loaded correctly
   */
  async verifyPageLoaded(): Promise<boolean> {
    try {
      // Check URL contains expected path
      const currentUrl = this.getCurrentUrl();
      if (!currentUrl.includes('xd.adobe.com')) {
        return false;
      }

      // Check main content is visible
      if (!(await this.locators.body().isVisible({ timeout: 3000 }))) {
        return false;
      }

      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get information about interactive elements on the page
   */
  async getInteractiveElements(): Promise<InteractiveElement[]> {
    const elements: InteractiveElement[] = [];
    const interactiveLocator = this.locators.interactiveElements();
    const count = await interactiveLocator.count();

    for (let i = 0; i < Math.min(count, 10); i++) {
      try {
        const element = interactiveLocator.nth(i);
        if (await element.isVisible({ timeout: 1000 })) {
          const elementInfo: InteractiveElement = {
            index: i,
            tagName: await element.evaluate(el => el.tagName.toLowerCase()),
            text: (await element.textContent()) || '',
            isEnabled: await element.isEnabled(),
            isVisible: true
          };
          elements.push(elementInfo);
        }
      } catch (error) {
        console.debug(`Error processing element ${i}: ${error}`);
      }
    }

    return elements;
  }

  /**
   * Hover over an element
   * @param index - Index of the element to hover over
   */
  async hoverOverElement(index: number = 0): Promise<boolean> {
    try {
      const interactiveLocator = this.locators.interactiveElements();
      const count = await interactiveLocator.count();
      
      if (index >= count) {
        console.error(`Element index ${index} out of range (total: ${count})`);
        return false;
      }

      const element = interactiveLocator.nth(index);
      
      // Check if element is visible before hovering
      if (!(await element.isVisible({ timeout: 1000 }))) {
        return false;
      }

      // Scroll to element first to ensure it's in viewport
      await element.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(200); // Brief wait after scrolling
      
      await element.hover();
      return true;
    } catch (error) {
      console.warn(`Hover failed for element at index ${index}: ${error instanceof Error ? error.message : error}`);
      return false;
    }
  }

  /**
   * Validate page content and structure
   */
  async validatePageContent(): Promise<ContentValidationResult> {
    try {
      const result: ContentValidationResult = {
        title: await this.getPageTitle(),
        hasContent: false,
        interactiveElementsCount: 0,
        contentElementsCount: 0,
        textContentLength: 0,
        validationPassed: false
      };

      // Count interactive elements
      result.interactiveElementsCount = await this.locators.interactiveElements().count();

      // Count content elements
      result.contentElementsCount = await this.locators.contentElements().count();

      // Check text content
      const bodyText = (await this.locators.body().textContent()) || '';
      result.textContentLength = bodyText.length;
      result.hasContent = bodyText.length > 0;

      // Overall validation
      result.validationPassed = (
        result.hasContent &&
        result.interactiveElementsCount > 0 &&
        result.contentElementsCount > 0
      );

      return result;
    } catch (error) {
      console.error(`Error validating page content: ${error}`);
      return {
        title: '',
        hasContent: false,
        interactiveElementsCount: 0,
        contentElementsCount: 0,
        textContentLength: 0,
        validationPassed: false,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  /**
   * Test responsive behavior across different viewport sizes
   */
  async testResponsiveBehavior(): Promise<ResponsiveTestResult> {
    const results: ResponsiveTestResult = {};
    const originalViewport = this.page.viewportSize();

    const testViewports = [
      { width: 1920, height: 1080, name: 'desktop' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 375, height: 667, name: 'mobile' }
    ];

    for (const viewport of testViewports) {
      try {
        await this.page.setViewportSize({ width: viewport.width, height: viewport.height });
        await this.page.waitForTimeout(1000); // Wait for layout adjustment

        // Check if main content is still visible
        const isResponsive = await this.locators.body().isVisible({ timeout: 1000 });
        results[viewport.name] = isResponsive;

      } catch (error) {
        console.error(`Error testing ${viewport.name} viewport: ${error}`);
        results[viewport.name] = false;
      }
    }

    // Restore original viewport
    if (originalViewport) {
      await this.page.setViewportSize(originalViewport);
    }

    return results;
  }

  /**
   * Wait for any loading indicators to disappear
   * @param timeout - Maximum time to wait
   */
  private async waitForLoadingComplete(timeout: number = 10000): Promise<void> {
    try {
      const loadingIndicator = this.locators.loadingIndicator();
      if (await loadingIndicator.isVisible({ timeout: 2000 })) {
        await loadingIndicator.waitFor({ state: 'hidden', timeout });
      }
    } catch (error) {
      console.debug('No loading indicator found or timeout waiting for it to disappear');
    }
  }


}

// Type definitions
export interface InteractiveElement {
  index: number;
  tagName: string;
  text: string;
  isEnabled: boolean;
  isVisible: boolean;
}

export interface ContentValidationResult {
  title: string;
  hasContent: boolean;
  interactiveElementsCount: number;
  contentElementsCount: number;
  textContentLength: number;
  validationPassed: boolean;
  error?: string;
}

export interface ResponsiveTestResult {
  [key: string]: boolean;
}