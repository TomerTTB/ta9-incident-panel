import { Page } from '@playwright/test';

/**
 * Base Page Object class providing common functionality for all page objects.
 * 
 * This abstract class implements the foundation for all page objects,
 * providing common methods for navigation and basic page operations.
 */
export abstract class BasePage {
  protected page: Page;
  protected url: string;

  constructor(page: Page, url: string = '') {
    this.page = page;
    this.url = url;
  }

  /**
   * Navigate to the page URL
   * @param timeout - Maximum time to wait for navigation
   */
  async navigateTo(timeout: number = 30000): Promise<void> {
    if (!this.url) {
      throw new Error('URL not defined for this page');
    }

    await this.page.goto(this.url, {
      waitUntil: 'networkidle',
      timeout
    });
  }

  /**
   * Get the current page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get the current page URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Wait for page to be in a stable state
   * @param timeout - Maximum time to wait
   */
  async waitForPageLoad(timeout: number = 30000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }


}