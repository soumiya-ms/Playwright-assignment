import { Page, Locator } from '@playwright/test';

/**
 * ProductListingPage - Page Object Model for product listing page
 */
export class ProductListingPage {
  readonly page: Page;
  readonly productList: Locator;
  readonly categoryHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = page.getByRole('list');
    // Category headings on the site are rendered as level 2
    this.categoryHeading = page.getByRole('heading', { level: 2 });
  }

  /**
   * Click on a product by name
   */
  async clickProduct(productName: string) {
    await this.page.getByRole('link', { name: new RegExp(productName) }).first().click();
  }

  /**
   * Get the count of products displayed
   */
  async getProductCount() {
    return await this.productList.getByRole('listitem').count();
  }

  /**
   * Verify the category heading is displayed
   */
  async verifyCategoryHeading(category: string) {
    const headingLocator = this.page.getByRole('heading', { name: new RegExp(category) });
    await headingLocator.waitFor({ state: 'visible', timeout: 5000 });
    const text = await headingLocator.first().innerText();
    if (!text?.includes(category)) {
      throw new Error(`Expected category ${category} not found in heading`);
    }
  }

  /**
   * Get all visible product names
   */
  async getVisibleProducts() {
    const products = await this.page.getByRole('list').getByRole('listitem').count();
    return products;
  }
}
