import { Page, Locator } from '@playwright/test';

/**
 * HomePage - Page Object Model for the home page of Polymer Shop
 */
export class HomePage {
  readonly page: Page;
  readonly mensOuterwearLink: Locator;
  readonly ladiesOuterwearLink: Locator;
  readonly mensTShirtsLink: Locator;
  readonly ladiesTShirtsLink: Locator;
  readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mensOuterwearLink = page.getByRole('link', { name: "Men's Outerwear", exact: true });
    this.ladiesOuterwearLink = page.getByRole('link', { name: "Ladies Outerwear", exact: true });
    this.mensTShirtsLink = page.getByRole('main').getByRole('link', { name: "Men's T-Shirts", exact: true });
    this.ladiesTShirtsLink = page.getByRole('link', { name: "Ladies T-Shirts", exact: true });
    // The cart element is rendered as a button inside a link; target the visible button
    this.shoppingCartLink = page.getByRole('button', { name: /Shopping cart:/ });
  }

  /**
   * Navigate to the home page
   */
  async goto() {
    await this.page.goto('https://shop.polymer-project.org/');
  }

  /**
   * Click on Men's T-Shirts category
   */
  async clickMensTShirts() {
    await this.mensTShirtsLink.click();
  }

  /**
   * Click on Men's Outerwear category
   */
  async clickMensOuterwear() {
    await this.mensOuterwearLink.click();
  }

  /**
   * Click on Ladies T-Shirts category
   */
  async clickLadiesTShirts() {
    await this.ladiesTShirtsLink.click();
  }

  /**
   * Click on Ladies Outerwear category
   */
  async clickLadiesOuterwear() {
    await this.ladiesOuterwearLink.click();
  }

  /**
   * Get the shopping cart counter text
   */
  async getShoppingCartCount() {
    // Try several locators to robustly find the visible cart text
    const candidates = [
      this.page.getByRole('button', { name: /Shopping cart:/ }),
      this.page.getByRole('link', { name: /Shopping cart:/ }),
      this.page.locator('a[href="/cart"] button'),
      this.page.locator('a[href="/cart"]'),
      this.page.locator('header').locator('text=/Shopping cart:/')
    ];

    for (const loc of candidates) {
      try {
        if (await loc.count() > 0) {
          const element = loc.first();
          const text = await element.innerText();
          if (text) {
            const trimmed = text.trim();
            if (trimmed.length > 0) return trimmed;
          }
          // Fall back to accessible attributes when visible text is empty
          const aria = await element.getAttribute('aria-label');
          if (aria && aria.trim().length > 0) return aria.trim();
          const title = await element.getAttribute('title');
          if (title && title.trim().length > 0) return title.trim();
          const alt = await element.getAttribute('alt');
          if (alt && alt.trim().length > 0) return alt.trim();
        }
      } catch (e) {
        // ignore and try next candidate
      }
    }

    // Try to find any visible text matching the cart count (e.g., "0 items")
    try {
      const countLocator = this.page.locator('text=/\\d+\\s*items?/i').first();
      if (await countLocator.count() > 0) {
        const txt = await countLocator.innerText();
        if (txt) return txt.trim();
      }
    } catch (e) {
      // ignore
    }

    return '';
  }

  /**
   * Verify home page is loaded
   */
  async verifyPageLoaded() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
