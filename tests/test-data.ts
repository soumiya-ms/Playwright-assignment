/**
 * Test Data and Configuration for E-Commerce Tests
 */

export const BASE_URL = 'https://shop.polymer-project.org';

/**
 * Product Test Data
 */
export const PRODUCT_DATA = {
  mensTShirts: {
    category: "Men's T-Shirts",
    categoryUrl: '/list/mens_tshirts',
    product: {
      name: 'YouTube Organic Cotton T-Shirt - Grey',
      price: '$14.75',
      size: 'L',
      quantity: '2',
      expectedTotal: '$29.50',
    },
  },
  mensOuterwear: {
    category: "Men's Outerwear",
    categoryUrl: '/list/mens_outerwear',
  },
  ladiesTShirts: {
    category: "Ladies T-Shirts",
    categoryUrl: '/list/ladies_tshirts',
  },
  ladiesOuterwear: {
    category: "Ladies Outerwear",
    categoryUrl: '/list/ladies_outerwear',
  },
};

/**
 * Customer Test Data
 */
export const CUSTOMER_DATA = {
  email: 'john.doe@example.com',
  phone: '5551234567',
  address: '123 Main Street',
  city: 'New York',
  state: 'NY',
  zip: '10001',
  country: 'United States',
};

/**
 * Payment Test Data
 * Using Visa test card: 4111 1111 1111 1111
 */
export const PAYMENT_DATA = {
  cardholderName: 'John Doe',
  cardNumber: '4111111111111111', // Visa test card
  expiryMonth: 'Dec',
  expiryYear: '2026',
  cvv: '123',
};

/**
 * Size Options
 */
export const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL'] as const;

/**
 * Quantity Options
 */
export const QUANTITY_OPTIONS = ['1', '2', '3', '4', '5'] as const;

/**
 * Country Options
 */
export const COUNTRIES = ['United States', 'Canada'] as const;

/**
 * Expiry Months
 */
export const EXPIRY_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/**
 * Expiry Years
 */
export const EXPIRY_YEARS = [
  '2016',
  '2017',
  '2018',
  '2019',
  '2020',
  '2021',
  '2022',
  '2023',
  '2024',
  '2025',
  '2026',
] as const;

/**
 * Expected Messages
 */
export const MESSAGES = {
  addedToCart: 'Added to cart',
  thankYou: 'Thank you',
  demoCheckoutComplete: 'Demo checkout process complete',
  demoNotice: 'Shop is a demo app - form data will not be sent',
  invalidPhoneNumber: 'Invalid Phone Number',
  invalidCity: 'Invalid City',
  invalidState: 'Invalid State/Province',
};

/**
 * Test Scenarios
 */
export const TEST_SCENARIOS = {
  completePurchaseFlow: {
    name: 'End-to-end purchase - Browse, Select, Add to Cart, and Place Order',
    category: 'Complete Purchase Flow',
    description: 'Complete user journey from browsing products to placing an order',
  },
  addMultipleProducts: {
    name: 'Add multiple products to cart',
    category: 'Shopping Cart Operations',
    description: 'Add multiple products with different sizes and quantities',
  },
  validatePhoneNumber: {
    name: 'Phone number validation',
    category: 'Edge Cases and Error Handling',
    description: 'Test phone number format validation',
  },
};

/**
 * Helper function to construct full URL
 */
export function getFullUrl(path: string): string {
  return `${BASE_URL}${path}`;
}

/**
 * Helper function to validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Helper function to validate phone format
 */
export function isValidPhone(phone: string): boolean {
  // Accept 10 digits only (no dashes, spaces, etc.)
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
}

/**
 * Helper function to validate card number
 */
export function isValidCardNumber(cardNumber: string): boolean {
  // Remove spaces and dashes
  const cleanNumber = cardNumber.replace(/[\s-]/g, '');
  // Check if it's 16 digits
  return /^\d{16}$/.test(cleanNumber);
}

/**
 * Helper function to validate CVV
 */
export function isValidCVV(cvv: string): boolean {
  // CVV should be 3 or 4 digits
  return /^\d{3,4}$/.test(cvv);
}
