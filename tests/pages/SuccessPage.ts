import { Page, Locator } from '@playwright/test';

/**
 * SuccessPage - Page Object Model for the order success page
 */
export class SuccessPage {
  readonly page: Page;
  readonly thankYouHeading: Locator;
  readonly demoCompleteMessage: Locator;
  readonly finishLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.thankYouHeading = page.getByRole('heading', { name: 'Thank you', level: 1 });
    this.demoCompleteMessage = page.locator('text=Demo checkout process complete');
    this.finishLink = page.getByRole('link', { name: 'Finish' });
  }

  /**
   * Verify thank you heading is displayed
   */
  async verifyThankYouHeading() {
    await this.thankYouHeading.waitFor({ state: 'visible' });
  }

  /**
   * Verify demo complete message is displayed
   */
  async verifyDemoCompleteMessage() {
    await this.demoCompleteMessage.waitFor({ state: 'visible' });
  }

  /**
   * Verify success page URL
   */
  async verifySuccessPageURL() {
    const url = this.page.url();
    if (!url.includes('/checkout/success')) {
      throw new Error(`Expected success page URL, but got: ${url}`);
    }
  }

  /**
   * Click finish link to return to home page
   */
  async clickFinish() {
    await this.finishLink.click();
  }

  /**
   * Verify page is loaded completely
   */
  async verifyPageLoaded() {
    await this.thankYouHeading.waitFor({ state: 'visible' });
    await this.demoCompleteMessage.waitFor({ state: 'visible' });
  }
}
