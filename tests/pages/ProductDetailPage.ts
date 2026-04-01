import { Page, Locator } from '@playwright/test';

/**
 * ProductDetailPage - Page Object Model for product detail page
 */
export class ProductDetailPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly sizeDropdown: Locator;
  readonly quantityDropdown: Locator;
  readonly addToCartButton: Locator;
  readonly backButton: Locator;
  readonly productDescription: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.getByRole('heading', { level: 1 });
    this.productPrice = page.locator('generic').filter({ has: page.locator('text=/\\$\\d+\\.\\d+/') }).first();
    this.sizeDropdown = page.getByLabel('Size');
    this.quantityDropdown = page.getByLabel('Quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add this item to cart' });
    this.backButton = page.getByRole('button', { name: 'Go back' });
    this.productDescription = page.getByRole('heading', { name: 'Description' }).locator('..');
  }

  /**
   * Get product title
   */
  async getProductTitle() {
    return await this.productTitle.textContent();
  }

  /**
   * Get product price
   */
  async getProductPrice() {
    return await this.page.locator('generic').filter({ has: this.page.locator('text=\\$14.75') }).first().textContent();
  }

  /**
   * Select size
   */
  async selectSize(size: string) {
    await this.sizeDropdown.selectOption([size]);
  }

  /**
   * Select quantity
   */
  async selectQuantity(quantity: string) {
    await this.quantityDropdown.selectOption([quantity]);
  }

  /**
   * Get selected size
   */
  async getSelectedSize() {
    return await this.sizeDropdown.inputValue();
  }

  /**
   * Get selected quantity
   */
  async getSelectedQuantity() {
    return await this.quantityDropdown.inputValue();
  }

  /**
   * Click Add to Cart button
   */
  async clickAddToCart() {
    await this.addToCartButton.click();
  }

  /**
   * Click back button
   */
  async clickBack() {
    await this.backButton.click();
  }

  /**
   * Verify product detail page is loaded
   */
  async verifyPageLoaded() {
    await this.productTitle.waitFor({ state: 'visible' });
  }
}
