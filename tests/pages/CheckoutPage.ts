import { Page, Locator } from '@playwright/test';

/**
 * CheckoutPage - Page Object Model for checkout page
 */
export class CheckoutPage {
  readonly page: Page;
  readonly checkoutHeading: Locator;
  readonly emailField: Locator;
  readonly phoneField: Locator;
  readonly addressField: Locator;
  readonly cityField: Locator;
  readonly stateField: Locator;
  readonly zipField: Locator;
  readonly countryDropdown: Locator;
  readonly cardholderNameField: Locator;
  readonly cardNumberField: Locator;
  readonly expiryMonthDropdown: Locator;
  readonly expiryYearDropdown: Locator;
  readonly cvvField: Locator;
  readonly placeOrderButton: Locator;
  readonly orderSummaryPrice: Locator;
  readonly orderTotalPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutHeading = page.getByRole('heading', { name: 'Checkout', level: 1 });
    this.emailField = page.getByRole('textbox', { name: 'Email Account Information' });
    this.phoneField = page.getByRole('textbox', { name: 'Phone Number Account' });
    this.addressField = page.getByRole('textbox', { name: 'Address Shipping Address' });
    this.cityField = page.getByRole('textbox', { name: 'City Shipping Address' });
    this.stateField = page.getByRole('textbox', { name: 'State/Province Shipping' });
    this.zipField = page.getByRole('textbox', { name: 'Zip/Postal Code Shipping' });
    this.countryDropdown = page.getByRole('combobox', { name: 'Country Shipping Address' });
    this.cardholderNameField = page.getByRole('textbox', { name: 'Cardholder Name' });
    this.cardNumberField = page.getByRole('textbox', { name: 'Card Number' });
    this.expiryMonthDropdown = page.getByLabel('Expiry month');
    this.expiryYearDropdown = page.getByLabel('Expiry year');
    this.cvvField = page.getByRole('textbox', { name: 'CVV' });
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    const orderSummarySection = page.getByRole('heading', { name: 'Order Summary' }).locator('..');
    this.orderSummaryPrice = orderSummarySection.getByText(/\$\d+\.\d{2}/).first();
    this.orderTotalPrice = page.getByText(/Total[\s\S]*\$\d+\.\d{2}/);
  }

  /**
   * Fill email field
   */
  async fillEmail(email: string) {
    await this.emailField.fill(email);
  }

  /**
   * Fill phone field
   */
  async fillPhone(phone: string) {
    await this.phoneField.fill(phone);
  }

  /**
   * Fill address field
   */
  async fillAddress(address: string) {
    await this.addressField.fill(address);
  }

  /**
   * Fill city field
   */
  async fillCity(city: string) {
    await this.cityField.fill(city);
  }

  /**
   * Fill state field
   */
  async fillState(state: string) {
    await this.stateField.fill(state);
  }

  /**
   * Fill zip code field
   */
  async fillZip(zip: string) {
    await this.zipField.fill(zip);
  }

  /**
   * Select country
   */
  async selectCountry(country: string) {
    await this.countryDropdown.selectOption([country]);
  }

  /**
   * Get selected country
   */
  async getSelectedCountry() {
    await this.countryDropdown.waitFor({ state: 'visible', timeout: 5000 });
    try {
      const handle = await this.countryDropdown.elementHandle();
      if (handle) {
        const label = await handle.evaluate((el: any) => {
          const select = el as HTMLSelectElement;
          if (select && select.options && select.selectedIndex >= 0) {
            return select.options[select.selectedIndex].text;
          }
          return null;
        });
        if (label) return label as string;
      }
    } catch (e) {
      // fallback
    }
    return await this.countryDropdown.inputValue();
  }

  /**
   * Fill cardholder name field
   */
  async fillCardholderName(name: string) {
    await this.cardholderNameField.fill(name);
  }

  /**
   * Fill card number field
   */
  async fillCardNumber(cardNumber: string) {
    await this.cardNumberField.fill(cardNumber);
  }

  /**
   * Select expiry month
   */
  async selectExpiryMonth(month: string) {
    await this.expiryMonthDropdown.selectOption([month]);
  }

  /**
   * Select expiry year
   */
  async selectExpiryYear(year: string) {
    await this.expiryYearDropdown.selectOption([year]);
  }

  /**
   * Fill CVV field
   */
  async fillCVV(cvv: string) {
    await this.cvvField.fill(cvv);
  }

  /**
   * Click Place Order button
   */
  async clickPlaceOrder() {
    await this.placeOrderButton.click();
  }

  /**
   * Fill complete shipping and billing information
   */
  async fillShippingInformation(
    email: string,
    phone: string,
    address: string,
    city: string,
    state: string,
    zip: string
  ) {
    await this.fillEmail(email);
    await this.fillPhone(phone);
    await this.fillAddress(address);
    await this.fillCity(city);
    await this.fillState(state);
    await this.fillZip(zip);
  }

  /**
   * Fill complete payment information
   */
  async fillPaymentInformation(
    cardholderName: string,
    cardNumber: string,
    expiryMonth: string,
    expiryYear: string,
    cvv: string
  ) {
    await this.fillCardholderName(cardholderName);
    await this.fillCardNumber(cardNumber);
    await this.selectExpiryMonth(expiryMonth);
    await this.selectExpiryYear(expiryYear);
    await this.fillCVV(cvv);
  }

  /**
   * Verify checkout page is loaded
   */
  async verifyPageLoaded() {
    await this.checkoutHeading.waitFor({ state: 'visible' });
  }

  /**
   * Verify order summary price
   */
  async verifyOrderSummaryPrice(expectedPrice: string) {
    await this.orderSummaryPrice.waitFor({ state: 'visible', timeout: 10000 });
    const priceText = await this.orderSummaryPrice.textContent();
    if (!priceText?.includes(expectedPrice)) {
      throw new Error(`Expected price ${expectedPrice} not found in order summary`);
    }
  }

  /**
   * Get email field value
   */
  async getEmail() {
    return await this.emailField.inputValue();
  }

  /**
   * Get phone field value
   */
  async getPhone() {
    return await this.phoneField.inputValue();
  }

  /**
   * Get address field value
   */
  async getAddress() {
    return await this.addressField.inputValue();
  }

  /**
   * Get city field value
   */
  async getCity() {
    return await this.cityField.inputValue();
  }

  /**
   * Get state field value
   */
  async getState() {
    return await this.stateField.inputValue();
  }

  /**
   * Get zip field value
   */
  async getZip() {
    return await this.zipField.inputValue();
  }

  /**
   * Get cardholder name field value
   */
  async getCardholderName() {
    return await this.cardholderNameField.inputValue();
  }

  /**
   * Get card number field value
   */
  async getCardNumber() {
    return await this.cardNumberField.inputValue();
  }

  /**
   * Get CVV field value
   */
  async getCVV() {
    return await this.cvvField.inputValue();
  }

  /**
   * Get order summary price
   */
  async getOrderSummaryPrice() {
    await this.orderSummaryPrice.waitFor({ state: 'visible', timeout: 5000 });
    return await this.orderSummaryPrice.textContent();
  }

  /**
   * Clear email field
   */
  async clearEmail() {
    await this.emailField.clear();
  }

  /**
   * Clear phone field
   */
  async clearPhone() {
    await this.phoneField.clear();
  }

  /**
   * Clear all form fields
   */
  async clearAllFields() {
    await this.emailField.clear();
    await this.phoneField.clear();
    await this.addressField.clear();
    await this.cityField.clear();
    await this.stateField.clear();
    await this.zipField.clear();
    await this.cardholderNameField.clear();
    await this.cardNumberField.clear();
    await this.cvvField.clear();
  }

  /**
   * Get validation error message for a specific field
   */
  async getFieldValidationError(fieldName: string): Promise<string | null> {
    try {
      const errorLocator = this.page.getByText(new RegExp(`Invalid ${fieldName}`, 'i')).first();
      if (await errorLocator.count() > 0) {
        return await errorLocator.textContent();
      }
    } catch (e) {
      // ignore
    }
    return null;
  }

  /**
   * Verify validation errors are displayed
   */
  async verifyValidationErrors(expectedErrors: string[]): Promise<boolean> {
    for (const errorText of expectedErrors) {
      const errorLocator = this.page.getByText(new RegExp(errorText, 'i'));
      if (await errorLocator.count() === 0) {
        return false;
      }
    }
    return true;
  }
}