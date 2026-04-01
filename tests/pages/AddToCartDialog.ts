import { Page, Locator } from '@playwright/test';

/**
 * AddToCartDialog - Page Object Model for the add-to-cart success dialog
 */
export class AddToCartDialog {
  readonly page: Page;
  readonly dialog: Locator;
  readonly addedToCartMessage: Locator;
  readonly viewCartLink: Locator;
  readonly checkoutLink: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Target dialog by accessible role to catch both <dialog> and role="dialog" implementations
    this.dialog = page.getByRole('dialog');
    this.addedToCartMessage = this.dialog.getByText(/Added to cart/i);
    this.viewCartLink = this.dialog.getByRole('link', { name: 'View Cart' });
    this.checkoutLink = this.dialog.getByRole('link', { name: 'Checkout' });
    this.closeButton = this.dialog.getByRole('button', { name: 'Close dialog' });
  }

  /**
   * Wait for dialog to appear
   */
  async waitForDialogVisible() {
    await this.dialog.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
   * Click View Cart link
   */
  async clickViewCart() {
    await this.viewCartLink.click();
  }

  /**
   * Click Checkout link
   */
  async clickCheckout() {
    await this.checkoutLink.click();
  }

  /**
   * Click close button
   */
  async clickClose() {
    await this.closeButton.click();
  }

  /**
   * Verify "Added to cart" message is displayed
   */
  async verifyAddedToCartMessage() {
    await this.addedToCartMessage.waitFor({ state: 'visible', timeout: 15000 });
  }
}
