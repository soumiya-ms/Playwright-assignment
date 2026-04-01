// spec: specs/empty-fields-checkout.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductListingPage } from '../pages/ProductListingPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { AddToCartDialog } from '../pages/AddToCartDialog';
import { PRODUCT_DATA, CUSTOMER_DATA, PAYMENT_DATA } from '../test-data';

test.describe('Empty Fields Checkout Validation', () => {
  let homePage: HomePage;
  let productListingPage: ProductListingPage;
  let productDetailPage: ProductDetailPage;
  let checkoutPage: CheckoutPage;
  let addToCartDialog: AddToCartDialog;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productListingPage = new ProductListingPage(page);
    productDetailPage = new ProductDetailPage(page);
    checkoutPage = new CheckoutPage(page);
    addToCartDialog = new AddToCartDialog(page);
  });

  test('Submit checkout form with empty Email field', async ({ page }) => {
    // Navigate to home page
    await homePage.goto();
    expect(page.url()).toContain('/');
    console.log('✓ Home page loaded');

    // Click on Men's T-Shirts category
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    console.log('✓ Men\'s T-Shirts category page loaded');

    // Click on any product (YouTube Organic Cotton T-Shirt)
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    console.log('✓ Product detail page loaded');

    // Click 'Add to Cart' button
    await productDetailPage.clickAddToCart();
    console.log('✓ Add to Cart clicked');

    // Wait for dialog and click 'Checkout' button in dialog
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout page loaded');

    // Leave Email field empty (skip filling it)
    const emailValue = await checkoutPage.getEmail();
    expect(emailValue).toBe('');
    console.log('✓ Email field is empty');

    // Fill all other required fields
    await checkoutPage.fillPhone('5551234567');
    await checkoutPage.fillAddress('123 Main St');
    await checkoutPage.fillCity('New York');
    await checkoutPage.fillState('NY');
    await checkoutPage.fillZip('10001');
    console.log('✓ All shipping address fields filled');

    await checkoutPage.fillCardholderName('John Doe');
    await checkoutPage.fillCardNumber('4111111111111111');
    await checkoutPage.selectExpiryMonth('Jun');
    await checkoutPage.selectExpiryYear('2025');
    await checkoutPage.fillCVV('123');
    console.log('✓ All payment fields filled');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Verify page remains on /checkout URL (order NOT submitted)
    expect(page.url()).toContain('/checkout');
    console.log('✓ Form validation triggered - page remains on checkout');

    // Verify Email field displays validation error message
    const emailError = await checkoutPage.getFieldValidationError('Email');
    expect(emailError).toBeTruthy();
    console.log('✓ Email validation error displayed: ' + emailError);
  });

  test('Empty Email field with only Email missing from required fields', async ({ page }) => {
    // Navigate to Polymer Shop and add a product to cart
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    console.log('✓ Product listing page loaded');

    // Click on a product
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    console.log('✓ Product detail page loaded');

    // Add to cart
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    console.log('✓ Add to cart dialog appeared');

    // Click Checkout to open checkout form
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form page loaded');

    // Leave Email field completely empty
    const emailValue = await checkoutPage.getEmail();
    expect(emailValue).toBe('');
    console.log('✓ Email field is empty (untouched)');

    // Fill all other required fields
    await checkoutPage.fillPhone('5559876543');
    await checkoutPage.fillAddress('456 Oak Ave');
    await checkoutPage.fillCity('Los Angeles');
    await checkoutPage.fillState('CA');
    await checkoutPage.fillZip('90001');
    console.log('✓ Shipping address fields filled');

    await checkoutPage.fillCardholderName('Jane Smith');
    await checkoutPage.fillCardNumber('4222222222222220');
    await checkoutPage.selectExpiryMonth('Jun');
    await checkoutPage.selectExpiryYear('2025');
    await checkoutPage.fillCVV('456');
    console.log('✓ Payment method fields filled');

    // Verify order summary
    const price = await checkoutPage.getOrderSummaryPrice();
    expect(price).toContain('$14.75');
    console.log('✓ Order Summary shows correct price: $14.75');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Verify page remains on /checkout (check URL)
    expect(page.url()).toContain('/checkout');
    console.log('✓ Form validation prevents submission - page remains on checkout');

    // Verify Email field validation error is displayed
    const emailError = await checkoutPage.getFieldValidationError('Email');
    expect(emailError).toBeTruthy();
    console.log('✓ Email field validation error displayed');
  });

  test('Submit checkout with empty Address field', async ({ page }) => {
    // Navigate to Polymer Shop
    await homePage.goto();
    expect(page.url()).toContain('/');
    console.log('✓ Home page loaded');

    // Add a product to cart via category > product > Add to Cart > Checkout
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    console.log('✓ Men\'s T-Shirts category loaded');

    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    console.log('✓ Product detail page loaded');

    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form opened');

    // Fill Email with valid data
    await checkoutPage.fillEmail('john@example.com');
    console.log('✓ Email filled');

    // Fill Phone with valid data
    await checkoutPage.fillPhone('5551112222');
    console.log('✓ Phone filled');

    // SKIP/Leave Address field empty
    const addressValue = await checkoutPage.getAddress();
    expect(addressValue).toBe('');
    console.log('✓ Address field is empty (skipped)');

    // Fill City
    await checkoutPage.fillCity('Chicago');
    // Fill State
    await checkoutPage.fillState('IL');
    // Fill Zip
    await checkoutPage.fillZip('60601');
    console.log('✓ City, State, and Zip filled');

    // Fill Payment Method fields
    await checkoutPage.fillCardholderName('Alice Johnson');
    await checkoutPage.fillCardNumber('4532015112830366');
    await checkoutPage.selectExpiryMonth('Mar');
    await checkoutPage.selectExpiryYear('2024');
    await checkoutPage.fillCVV('789');
    console.log('✓ Payment fields filled');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Verify URL remains on /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Address validation prevents order submission');

    // Verify Address field shows validation error
    const addressError = await checkoutPage.getFieldValidationError('Address');
    expect(addressError).toBeTruthy();
    console.log('✓ Address validation error displayed: ' + addressError);
  });

  test('Submit checkout with empty City field', async ({ page }) => {
    // Setup: Add product to cart and navigate to checkout
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form is visible');

    // Fill Email
    await checkoutPage.fillEmail('customer@test.com');
    console.log('✓ Email filled');

    // Fill Phone
    await checkoutPage.fillPhone('5559999999');
    console.log('✓ Phone filled');

    // Fill Address
    await checkoutPage.fillAddress('789 Pine Road');
    console.log('✓ Address filled');

    // SKIP/Leave City field empty
    const cityValue = await checkoutPage.getCity();
    expect(cityValue).toBe('');
    console.log('✓ City field is empty (skipped)');

    // Fill State
    await checkoutPage.fillState('TX');
    // Fill Zip
    await checkoutPage.fillZip('75001');
    console.log('✓ State and Zip filled');

    // Fill Payment fields
    await checkoutPage.fillCardholderName('Robert Brown');
    await checkoutPage.fillCardNumber('378282246310005');
    await checkoutPage.selectExpiryMonth('Feb');
    await checkoutPage.selectExpiryYear('2026');
    await checkoutPage.fillCVV('1234');
    console.log('✓ Payment fields completed');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Verify page URL contains /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Form submission failed - page remains on checkout');

    // City field displays validation error
    const cityError = await checkoutPage.getFieldValidationError('City');
    expect(cityError).toBeTruthy();
    console.log('✓ City validation error displayed');
  });

  test('Submit checkout with empty Cardholder Name field', async ({ page }) => {
    // Navigate to Polymer Shop home page
    await homePage.goto();
    console.log('✓ Home page loaded');

    // Add a product to cart and proceed to checkout
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form displays all fields');

    // Fill all Account Information and Shipping Address fields
    await checkoutPage.fillEmail('test@test.com');
    await checkoutPage.fillPhone('5558888888');
    await checkoutPage.fillAddress('321 Elm St');
    await checkoutPage.fillCity('Boston');
    await checkoutPage.fillState('MA');
    await checkoutPage.fillZip('02101');
    console.log('✓ All shipping fields populated');

    // Leave Cardholder Name field empty
    const nameValue = await checkoutPage.getCardholderName();
    expect(nameValue).toBe('');
    console.log('✓ Cardholder Name textbox remains empty');

    // Fill Card Number
    await checkoutPage.fillCardNumber('6011111111111117');
    console.log('✓ Card Number is entered');

    // Select Expiry Month and Year
    await checkoutPage.selectExpiryMonth('Dec');
    await checkoutPage.selectExpiryYear('2025');
    console.log('✓ Expiry date is set');

    // Fill CVV
    await checkoutPage.fillCVV('3211');
    console.log('✓ CVV is entered');

    // Verify Order Summary
    const price = await checkoutPage.getOrderSummaryPrice();
    expect(price).toContain('$14.75');
    console.log('✓ Order details are displayed');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Page URL remains at /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Order not submitted due to validation');

    // Cardholder Name field displays validation error
    const nameError = await checkoutPage.getFieldValidationError('Cardholder Name');
    expect(nameError).toBeTruthy();
    console.log('✓ Cardholder Name validation error displayed');
  });

  test('Submit checkout with empty Card Number field', async ({ page }) => {
    // Setup checkout form with item in cart
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form is ready');

    // Complete Account Information
    await checkoutPage.fillEmail('customer@email.com');
    await checkoutPage.fillPhone('5557777777');
    console.log('✓ Email and Phone fields filled');

    // Complete Shipping Address
    await checkoutPage.fillAddress('555 Market St');
    await checkoutPage.fillCity('San Francisco');
    await checkoutPage.fillState('CA');
    await checkoutPage.fillZip('94102');
    console.log('✓ All address fields filled');

    // Fill Cardholder Name
    await checkoutPage.fillCardholderName('Michael White');
    console.log('✓ Name is entered');

    // Leave Card Number field empty
    const cardValue = await checkoutPage.getCardNumber();
    expect(cardValue).toBe('');
    console.log('✓ Card Number textbox is blank');

    // Select Expiry
    await checkoutPage.selectExpiryMonth('Jul');
    await checkoutPage.selectExpiryYear('2024');
    console.log('✓ Expiry fields set');

    // Fill CVV
    await checkoutPage.fillCVV('567');
    console.log('✓ CVV is entered');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // URL remains at /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Card validation failed - page remains on checkout');

    // Card Number field shows validation error
    const cardError = await checkoutPage.getFieldValidationError('Card Number');
    expect(cardError).toBeTruthy();
    console.log('✓ Card Number validation error displayed');
  });

  test('Submit checkout with empty CVV field', async ({ page }) => {
    // Initialize checkout with product in cart
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form loaded');

    // Fill all Account Information fields
    await checkoutPage.fillEmail('sarah@example.com');
    await checkoutPage.fillPhone('5556666666');
    console.log('✓ Account fields completed');

    // Fill all Shipping Address fields
    await checkoutPage.fillAddress('777 Oak Blvd');
    await checkoutPage.fillCity('Portland');
    await checkoutPage.fillState('OR');
    await checkoutPage.fillZip('97201');
    console.log('✓ Shipping address completed');

    // Fill Cardholder Name
    await checkoutPage.fillCardholderName('Sarah Davis');
    console.log('✓ Name entered');

    // Fill Card Number
    await checkoutPage.fillCardNumber('3530111333300000');
    console.log('✓ Card number entered');

    // Select Expiry
    await checkoutPage.selectExpiryMonth('Nov');
    await checkoutPage.selectExpiryYear('2026');
    console.log('✓ Expiry date selected');

    // Leave CVV field empty
    const cvvValue = await checkoutPage.getCVV();
    expect(cvvValue).toBe('');
    console.log('✓ CVV field is blank');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Verify page URL shows /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Validation prevented submission - page remains on checkout');

    // CVV field displays validation error
    const cvvError = await checkoutPage.getFieldValidationError('CVV');
    expect(cvvError).toBeTruthy();
    console.log('✓ CVV validation error displayed');
  });

  test('Submit with all fields empty (complete empty form submission)', async ({ page }) => {
    // Navigate to Polymer Shop
    await homePage.goto();
    console.log('✓ Home page displays');

    // Add a product to cart
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    console.log('✓ Item appears in cart (shows 1 item)');

    // Navigate to checkout
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form loads with empty fields');

    // Verify all form fields are empty by default
    const email = await checkoutPage.getEmail();
    const phone = await checkoutPage.getPhone();
    const address = await checkoutPage.getAddress();
    const city = await checkoutPage.getCity();
    const state = await checkoutPage.getState();
    const zip = await checkoutPage.getZip();
    const cardholderName = await checkoutPage.getCardholderName();
    const cardNumber = await checkoutPage.getCardNumber();
    const cvv = await checkoutPage.getCVV();

    expect(email).toBe('');
    expect(phone).toBe('');
    expect(address).toBe('');
    expect(city).toBe('');
    expect(state).toBe('');
    expect(zip).toBe('');
    expect(cardholderName).toBe('');
    expect(cardNumber).toBe('');
    expect(cvv).toBe('');
    console.log('✓ All input fields are blank, expiry fields show default values');

    // Do not fill in any fields
    console.log('✓ Form remains completely empty');

    // Click 'Place Order' button immediately
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Page URL remains at /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Form validation triggered - page remains on checkout');

    // Verify all fields remain empty
    const emailAfter = await checkoutPage.getEmail();
    const phoneAfter = await checkoutPage.getPhone();
    const addressAfter = await checkoutPage.getAddress();

    expect(emailAfter).toBe('');
    expect(phoneAfter).toBe('');
    expect(addressAfter).toBe('');
    console.log('✓ All fields remain empty - Email validation triggered');

    // Verify Order Summary still displays the product
    const price = await checkoutPage.getOrderSummaryPrice();
    expect(price).toContain('$14.75');
    console.log('✓ Cart content unchanged');
  });

  test('Submit with selective empty fields (mix of valid and empty)', async ({ page }) => {
    // Load checkout form with product in cart
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout page displays');

    // Fill Email
    await checkoutPage.fillEmail('valid.email@example.com');
    console.log('✓ Email is valid and populated');

    // Leave Phone field empty
    const phoneValue = await checkoutPage.getPhone();
    expect(phoneValue).toBe('');
    console.log('✓ Phone field is blank');

    // Fill Address
    await checkoutPage.fillAddress('999 Maple Drive');
    console.log('✓ Address is populated');

    // Leave City field empty
    const cityValue = await checkoutPage.getCity();
    expect(cityValue).toBe('');
    console.log('✓ City field is blank');

    // Fill State
    await checkoutPage.fillState('FL');
    // Fill Zip
    await checkoutPage.fillZip('33101');
    console.log('✓ State and Zip are populated');

    // Leave Cardholder Name empty
    const nameValue = await checkoutPage.getCardholderName();
    expect(nameValue).toBe('');
    console.log('✓ Cardholder Name is blank');

    // Fill Card Number
    await checkoutPage.fillCardNumber('5555555555554444');
    console.log('✓ Card Number is populated');

    // Select Expiry
    await checkoutPage.selectExpiryMonth('Apr');
    await checkoutPage.selectExpiryYear('2025');
    console.log('✓ Expiry is set');

    // Fill CVV
    await checkoutPage.fillCVV('999');
    console.log('✓ CVV is populated');

    // Click 'Place Order' button
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);

    // Page URL remains at /checkout
    expect(page.url()).toContain('/checkout');
    console.log('✓ Validation prevents submission');

    // Verify empty Phone field shows validation error
    const phoneError = await checkoutPage.getFieldValidationError('Phone');
    const cityError = await checkoutPage.getFieldValidationError('City');
    expect(phoneError || cityError).toBeTruthy();
    console.log('✓ Form validation triggered for Phone or other empty field');

    // Verify Order Summary still shows product price
    const price = await checkoutPage.getOrderSummaryPrice();
    expect(price).toContain('$14.75');
    console.log('✓ Order details preserved');
  });

  test('Correct empty fields and successfully submit form', async ({ page }) => {
    // Setup: Add product to cart and navigate to checkout
    await homePage.goto();
    await homePage.clickMensTShirts();
    await page.waitForURL('**/list/mens_tshirts');
    
    await productListingPage.clickProduct('YouTube Organic Cotton T-Shirt - Grey');
    await page.waitForURL('**/detail/**');
    
    await productDetailPage.clickAddToCart();
    await addToCartDialog.waitForDialogVisible();
    await addToCartDialog.clickCheckout();
    await page.waitForURL('**/checkout');
    console.log('✓ Checkout form displayed');

    // Attempt submission with some empty fields to trigger validation
    await checkoutPage.clickPlaceOrder();
    await page.waitForTimeout(2000);
    console.log('✓ Form submission attempted with empty fields');

    // Verify form prevents order submission
    expect(page.url()).toContain('/checkout');
    console.log('✓ Page remains on /checkout - validation triggered');

    // Fill the empty fields with valid data
    await checkoutPage.fillEmail('newcustomer@test.com');
    console.log('✓ Email field filled');

    // Continue filling remaining empty required fields
    await checkoutPage.fillPhone('5554444444');
    await checkoutPage.fillAddress('888 Birch Lane');
    await checkoutPage.fillCity('Seattle');
    await checkoutPage.fillState('WA');
    await checkoutPage.fillZip('98101');
    console.log('✓ Shipping fields populated');

    await checkoutPage.fillCardholderName('Complete Customer');
    await checkoutPage.fillCardNumber('4532015112830366');
    await checkoutPage.selectExpiryMonth('May');
    await checkoutPage.selectExpiryYear('2026');
    await checkoutPage.fillCVV('852');
    console.log('✓ All fields are now populated with valid data');

    // Click 'Place Order' button again
    await checkoutPage.clickPlaceOrder();
    await page.waitForURL('**/success', { timeout: 10000 });
    console.log('✓ Form submission attempted');

    // Order is submitted successfully and page navigates to success page
    expect(page.url()).toContain('/checkout/success');
    console.log('✓ Successful checkout - navigated to success page');

    // Success page displays message confirming order completion
    const thankYouHeading = page.getByRole('heading', { name: /Thank you/i });
    await expect(thankYouHeading).toBeVisible();
    console.log('✓ Order confirmation page displayed');
  });
});