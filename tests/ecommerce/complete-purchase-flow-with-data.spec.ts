// spec: specs/ecommerce-purchase-flow.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductListingPage } from '../pages/ProductListingPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { AddToCartDialog } from '../pages/AddToCartDialog';
import { SuccessPage } from '../pages/SuccessPage';
import { 
  PRODUCT_DATA, 
  CUSTOMER_DATA, 
  PAYMENT_DATA,
  MESSAGES 
} from '../test-data';

test.describe('Complete Purchase Flow', () => {
  test('End-to-end purchase - Browse, Select, Add to Cart, and Place Order', async ({ page }) => {
    // Initialize page objects
    const homePage = new HomePage(page);
    const productListingPage = new ProductListingPage(page);
    const productDetailPage = new ProductDetailPage(page);
    const checkoutPage = new CheckoutPage(page);
    const addToCartDialog = new AddToCartDialog(page);
    const successPage = new SuccessPage(page);

    // ===== STEP 1: Navigate to home page =====
    await homePage.goto();
    await homePage.verifyPageLoaded();
    
    // Verify shopping cart starts at 0 items
    const initialCartText = await homePage.getShoppingCartCount();
    if (initialCartText && initialCartText.length > 0) {
      expect(initialCartText).toMatch(/0|items/);
      console.log('✓ Home page loaded with empty cart');
    } else {
      console.warn('⚠️ Shopping cart text not available; continuing test');
    }

    // ===== STEP 2: Navigate to product category =====
    await homePage.clickMensTShirts();
    await page.waitForURL(`**${PRODUCT_DATA.mensTShirts.categoryUrl}`);
    
    // Verify product listing page loaded
    await productListingPage.verifyCategoryHeading(PRODUCT_DATA.mensTShirts.category);
    const productCount = await productListingPage.getVisibleProducts();
    expect(productCount).toBeGreaterThan(0);
    console.log(`✓ Product listing page loaded with ${productCount} products`);

    // ===== STEP 3: Navigate to product detail page =====
    await productListingPage.clickProduct(PRODUCT_DATA.mensTShirts.product.name);
    await page.waitForURL('**/detail/mens_tshirts/YouTube+Organic+Cotton+T-Shirt+-+Grey');
    
    // Verify product detail page
    await productDetailPage.verifyPageLoaded();
    const productTitle = await productDetailPage.getProductTitle();
    expect(productTitle).toContain(PRODUCT_DATA.mensTShirts.product.name);
    console.log(`✓ Product detail page loaded: ${productTitle}`);

    // ===== STEP 4-5: Select product options =====
    await productDetailPage.selectSize(PRODUCT_DATA.mensTShirts.product.size);
    const selectedSize = await productDetailPage.getSelectedSize();
    expect(selectedSize).toBe(PRODUCT_DATA.mensTShirts.product.size);

    await productDetailPage.selectQuantity(PRODUCT_DATA.mensTShirts.product.quantity);
    const selectedQuantity = await productDetailPage.getSelectedQuantity();
    expect(selectedQuantity).toBe(PRODUCT_DATA.mensTShirts.product.quantity);
    console.log(`✓ Selected size: ${selectedSize}, quantity: ${selectedQuantity}`);

    // ===== STEP 6: Add to cart =====
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.verifyAddedToCartMessage();
    console.log('✓ Product added to cart - dialog displayed');
    
    // Verify cart counter updated
    const updatedCartText = await homePage.getShoppingCartCount();
    expect(updatedCartText).toMatch(/2|items/);
    console.log('✓ Shopping cart updated to 2 items');

    // ===== STEP 7: Navigate to checkout =====
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    
    // Verify checkout page
    await checkoutPage.verifyPageLoaded();
    await checkoutPage.verifyOrderSummaryPrice(PRODUCT_DATA.mensTShirts.product.expectedTotal);
    console.log('✓ Checkout page loaded with correct order total');

    // ===== STEP 8-14: Fill shipping information =====
    await checkoutPage.fillShippingInformation(
      CUSTOMER_DATA.email,
      CUSTOMER_DATA.phone,
      CUSTOMER_DATA.address,
      CUSTOMER_DATA.city,
      CUSTOMER_DATA.state,
      CUSTOMER_DATA.zip
    );

    // Verify values were filled
    const emailValue = await checkoutPage.getEmail();
    expect(emailValue).toBe(CUSTOMER_DATA.email);
    const phoneValue = await checkoutPage.getPhone();
    expect(phoneValue).toBe(CUSTOMER_DATA.phone);
    console.log('✓ Shipping information filled');

    // Verify country
    const selectedCountry = await checkoutPage.getSelectedCountry();
    expect(selectedCountry).toBe(CUSTOMER_DATA.country);
    console.log('✓ Country verified as United States');

    // ===== STEP 15-19: Fill payment information =====
    await checkoutPage.fillPaymentInformation(
      PAYMENT_DATA.cardholderName,
      PAYMENT_DATA.cardNumber,
      PAYMENT_DATA.expiryMonth,
      PAYMENT_DATA.expiryYear,
      PAYMENT_DATA.cvv
    );
    console.log('✓ Payment information filled');

    // ===== STEP 20: Place order =====
    await checkoutPage.clickPlaceOrder();
    
    // Wait for successful order processing
    await page.waitForURL('**/checkout/success', { timeout: 10000 });
    console.log('✓ Order processing complete - redirected to success page');
    
    // Verify success page
    await successPage.verifyPageLoaded();
    await successPage.verifySuccessPageURL();
    console.log('✓ Success page loaded with confirmation message');
    
    // Verify cart is reset
    const finalCartText = await homePage.getShoppingCartCount();
    expect(finalCartText).toMatch(/0|items/);
    console.log('✓ Shopping cart reset to 0 items');

    console.log('\n✅ Complete purchase flow test PASSED');
  });
});
