import { Page } from '@playwright/test';

/**
 * Test helper utilities for common test operations.
 * 
 * This class provides utility methods that can be used across different tests
 * to perform common operations and validations. It demonstrates a clean
 * utility framework pattern for test automation.
 */
export class TestHelpers {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Validate URL contains expected parts
   * Used to verify correct page navigation and URL structure
   */
  validateUrl(url: string, expectedParts: string[]): boolean {
    return expectedParts.every(part => url.includes(part));
  }
}

