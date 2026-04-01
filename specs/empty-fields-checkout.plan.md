# Empty Fields Checkout Validation Test Plan

## Application Overview

This test plan covers validation scenarios where required form fields are left empty during the checkout process. The Polymer Shop e-commerce application has several required fields including Email, Phone Number, Address, City, State/Province, Zip/Postal Code, and all Payment Method fields. This plan tests the form's ability to prevent order submission when required fields are left empty, and verifies appropriate validation error messages are displayed.

## Test Scenarios

### 1. Empty Email Field Validation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit checkout form with empty Email field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to home page
    - expect: Page title shows 'Home - SHOP'
  2. -
    - expect: Click on Men's T-Shirts category
    - expect: Product listing page displays
  3. -
    - expect: Click on any product (e.g., YouTube Organic Cotton T-Shirt)
    - expect: Product detail page loads with Size and Quantity selectors
  4. -
    - expect: Click 'Add to Cart' button
    - expect: Add-to-cart dialog appears showing 'Added to cart'
  5. -
    - expect: Click 'Checkout' button in dialog
    - expect: Checkout form page loads with all form fields
  6. -
    - expect: Verify Email field is currently empty
    - expect: Email textbox is empty by default
  7. -
    - expect: Leave Email field empty
    - expect: Email field remains empty
  8. -
    - expect: Fill in all other required fields (Phone: 5551234567, Address: 123 Main St, City: New York, State: NY, Zip: 10001, Cardholder Name: John Doe, Card Number: 4111111111111111, CVV: 123)
    - expect: All fields except Email are populated
  9. -
    - expect: Click 'Place Order' button
    - expect: Form validation is triggered
  10. -
    - expect: Verify page remains on /checkout URL
    - expect: Order is NOT submitted - page URL contains /checkout
  11. -
    - expect: Verify Email field displays validation error message
    - expect: Error message appears indicating Email is required or invalid

#### 1.2. Empty Email field with only Email missing from required fields

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to Polymer Shop and add a product to cart
    - expect: Item is added, checkout dialog appears
  2. -
    - expect: Click Checkout to open checkout form
    - expect: Checkout form page loads
  3. -
    - expect: Verify Email field has placeholder 'Email'
    - expect: Email textbox is ready for input
  4. -
    - expect: Leave Email field completely empty (do not focus or interact with it)
    - expect: Email field remains untouched and empty
  5. -
    - expect: Fill Phone field with valid data: 5559876543
    - expect: Phone field is populated
  6. -
    - expect: Fill Address field with valid data: 456 Oak Ave
    - expect: Address field is populated
  7. -
    - expect: Fill City field with valid data: Los Angeles
    - expect: City field is populated
  8. -
    - expect: Fill State field with valid data: CA
    - expect: State field is populated
  9. -
    - expect: Fill Zip field with valid data: 90001
    - expect: Zip field is populated
  10. -
    - expect: Fill Cardholder Name with valid data: Jane Smith
    - expect: Cardholder Name field is populated
  11. -
    - expect: Fill Card Number with valid test data: 4222222222222220
    - expect: Card Number field is populated
  12. -
    - expect: Select Expiry Month: Jun, Expiry Year: 2025
    - expect: Expiry fields are set to future date
  13. -
    - expect: Fill CVV with valid data: 456
    - expect: CVV field is populated
  14. -
    - expect: Verify order shows product with price $14.75
    - expect: Order Summary displays correct item and price
  15. -
    - expect: Click 'Place Order' button
    - expect: Form submission is attempted
  16. -
    - expect: Page remains on /checkout (check URL)
    - expect: Form validation prevents submission
  17. -
    - expect: Verify Email field validation error is displayed
    - expect: Validation error indicates Email is required

### 2. Empty Shipping Address Fields Validation

**Seed:** `tests/seed.spec.ts`

#### 2.1. Submit checkout with empty Address field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to Polymer Shop
    - expect: Home page loads
  2. -
    - expect: Add a product to cart via category > product > Add to Cart > Checkout
    - expect: Checkout form opens
  3. -
    - expect: Verify Address field has placeholder 'Address'
    - expect: Address textbox is visible and ready
  4. -
    - expect: Fill Email with valid data: john@example.com
    - expect: Email field is populated
  5. -
    - expect: Fill Phone with valid data: 5551112222
    - expect: Phone field is populated
  6. -
    - expect: SKIP/Leave Address field empty
    - expect: Address field remains blank
  7. -
    - expect: Fill City with valid data: Chicago
    - expect: City field is populated
  8. -
    - expect: Fill State with valid data: IL
    - expect: State field is populated
  9. -
    - expect: Fill Zip with valid data: 60601
    - expect: Zip field is populated
  10. -
    - expect: Fill all Payment Method fields (Cardholder Name: Alice Johnson, Card: 4532015112830366, Month: Mar, Year: 2024, CVV: 789)
    - expect: Payment fields are populated
  11. -
    - expect: Click 'Place Order' button
    - expect: Form submission attempted
  12. -
    - expect: Verify URL remains on /checkout
    - expect: Address validation prevents order submission
  13. -
    - expect: Verify Address field shows validation error
    - expect: Error message indicates Address is required

#### 2.2. Submit checkout with empty City field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Setup: Add product to cart and navigate to checkout
    - expect: Checkout form is visible
  2. -
    - expect: Fill Email: customer@test.com
    - expect: Email is entered
  3. -
    - expect: Fill Phone: 5559999999
    - expect: Phone is entered
  4. -
    - expect: Fill Address: 789 Pine Road
    - expect: Address is entered
  5. -
    - expect: SKIP/Leave City field empty
    - expect: City field remains blank
  6. -
    - expect: Fill State: TX
    - expect: State is entered
  7. -
    - expect: Fill Zip: 75001
    - expect: Zip is entered
  8. -
    - expect: Fill Cardholder Name: Robert Brown, Card Number: 378282246310005, Expiry: Feb/2026, CVV: 1234
    - expect: Payment fields are completed
  9. -
    - expect: Click 'Place Order' button
    - expect: Form validation is triggered
  10. -
    - expect: Verify page URL contains /checkout
    - expect: Form submission failed
  11. -
    - expect: City field displays validation error
    - expect: Error message shown for empty City

### 3. Empty Payment Method Fields Validation

**Seed:** `tests/seed.spec.ts`

#### 3.1. Submit checkout with empty Cardholder Name field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to Polymer Shop home page
    - expect: Home page loaded
  2. -
    - expect: Add a product to cart and proceed to checkout
    - expect: Checkout form displays all fields
  3. -
    - expect: Fill all Account Information and Shipping Address fields with valid data (Email: test@test.com, Phone: 5558888888, Address: 321 Elm St, City: Boston, State: MA, Zip: 02101)
    - expect: All shipping fields populated
  4. -
    - expect: Leave Cardholder Name field empty (skip this field)
    - expect: Cardholder Name textbox remains empty
  5. -
    - expect: Fill Card Number: 6011111111111117
    - expect: Card Number is entered
  6. -
    - expect: Select Expiry Month: Dec, Expiry Year: 2025
    - expect: Expiry date is set
  7. -
    - expect: Fill CVV: 3211
    - expect: CVV is entered
  8. -
    - expect: Verify Order Summary shows the product and total price
    - expect: Order details are displayed
  9. -
    - expect: Click 'Place Order' button
    - expect: Form submission attempted
  10. -
    - expect: Page URL remains at /checkout
    - expect: Order not submitted due to validation
  11. -
    - expect: Cardholder Name field displays validation error
    - expect: Error indicates name is required

#### 3.2. Submit checkout with empty Card Number field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Setup checkout form with item in cart
    - expect: Checkout form is ready
  2. -
    - expect: Complete Account Information: Email and Phone
    - expect: Email and Phone fields filled
  3. -
    - expect: Complete Shipping Address: Address, City, State, Zip
    - expect: All address fields filled
  4. -
    - expect: Fill Cardholder Name: Michael White
    - expect: Name is entered
  5. -
    - expect: Leave Card Number field empty
    - expect: Card Number textbox is blank
  6. -
    - expect: Select Expiry Month: Jul, Year: 2024
    - expect: Expiry fields set
  7. -
    - expect: Fill CVV: 567
    - expect: CVV is entered
  8. -
    - expect: Click 'Place Order' button
    - expect: Form submission triggered
  9. -
    - expect: URL remains at /checkout (validation prevents submission)
    - expect: Card validation failed
  10. -
    - expect: Card Number field shows validation error
    - expect: Error message displayed for empty Card

#### 3.3. Submit checkout with empty CVV field

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Initialize checkout with product in cart
    - expect: Checkout form loaded
  2. -
    - expect: Fill all Account Information fields (Email, Phone)
    - expect: Account fields completed
  3. -
    - expect: Fill all Shipping Address fields (Address, City, State, Zip)
    - expect: Shipping address completed
  4. -
    - expect: Fill Cardholder Name: Sarah Davis
    - expect: Name entered
  5. -
    - expect: Fill Card Number: 3530111333300000
    - expect: Card number entered
  6. -
    - expect: Select Expiry Month: Nov, Year: 2026
    - expect: Expiry date selected
  7. -
    - expect: Leave CVV field empty
    - expect: CVV field is blank
  8. -
    - expect: Click 'Place Order' button
    - expect: Form submission attempted
  9. -
    - expect: Verify page URL shows /checkout
    - expect: Validation prevented submission
  10. -
    - expect: CVV field displays validation error message
    - expect: Error shown for missing CVV

### 4. Multiple Empty Fields and Form State Validation

**Seed:** `tests/seed.spec.ts`

#### 4.1. Submit with all fields empty (complete empty form submission)

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Navigate to Polymer Shop
    - expect: Home page displays
  2. -
    - expect: Add a product to cart
    - expect: Item appears in cart (shows 1 item)
  3. -
    - expect: Navigate to checkout
    - expect: Checkout form loads with empty fields
  4. -
    - expect: Verify all form fields are empty by default (Email, Phone, Address, City, State, Zip, Cardholder Name, Card Number, CVV)
    - expect: All input fields are blank, expiry fields show default values
  5. -
    - expect: Do not fill in any fields
    - expect: Form remains completely empty
  6. -
    - expect: Click 'Place Order' button immediately
    - expect: Form validation is triggered
  7. -
    - expect: Page URL remains at /checkout (check with page.url())
    - expect: Order was not submitted
  8. -
    - expect: Verify Email field is still empty and may show validation error
    - expect: Email validation triggered
  9. -
    - expect: Verify Phone field is still empty
    - expect: Phone field remains empty
  10. -
    - expect: Verify Address field is still empty
    - expect: Address field remains empty
  11. -
    - expect: Verify payment fields (Name, Card, CVV) are still empty
    - expect: Payment fields remain empty
  12. -
    - expect: Verify Order Summary still displays the product ($14.75)
    - expect: Cart content unchanged

#### 4.2. Submit with selective empty fields (mix of valid and empty)

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Load checkout form with product in cart
    - expect: Checkout page displays
  2. -
    - expect: Fill Email: valid.email@example.com
    - expect: Email is valid and populated
  3. -
    - expect: Leave Phone field empty
    - expect: Phone field is blank
  4. -
    - expect: Fill Address: 999 Maple Drive
    - expect: Address is populated
  5. -
    - expect: Leave City field empty
    - expect: City field is blank
  6. -
    - expect: Fill State: FL
    - expect: State is populated
  7. -
    - expect: Fill Zip: 33101
    - expect: Zip is populated
  8. -
    - expect: Leave Cardholder Name empty
    - expect: Cardholder Name is blank
  9. -
    - expect: Fill Card Number: 5555555555554444
    - expect: Card Number is populated
  10. -
    - expect: Select Expiry Month: Apr, Year: 2025
    - expect: Expiry is set
  11. -
    - expect: Fill CVV: 999
    - expect: CVV is populated
  12. -
    - expect: Click 'Place Order' button
    - expect: Form submission attempted
  13. -
    - expect: Page URL remains at /checkout
    - expect: Validation prevents submission
  14. -
    - expect: Verify empty Phone field shows validation error OR Page contains error message
    - expect: Form validation triggered for Phone or other empty field
  15. -
    - expect: Verify Order Summary still shows product price $14.75
    - expect: Order details preserved

#### 4.3. Correct empty fields and successfully submit form

**File:** `tests/ecommerce/empty-fields-checkout.spec.ts`

**Steps:**
  1. -
    - expect: Setup: Add product to cart and navigate to checkout
    - expect: Checkout form displayed
  2. -
    - expect: Attempt submission with some empty fields to trigger validation
    - expect: Validation errors appear
  3. -
    - expect: Verify form prevents order submission
    - expect: Page remains on /checkout
  4. -
    - expect: Fill the first empty field found (e.g., Email: newcustomer@test.com)
    - expect: Field is now populated
  5. -
    - expect: Continue filling remaining empty required fields (Phone, Address, City, State, Zip, Cardholder Name, Card, CVV)
    - expect: All fields are now populated with valid data
  6. -
    - expect: Click 'Place Order' button again
    - expect: Form submission is attempted
  7. -
    - expect: Order is submitted successfully and page navigates to success page (/success URL)
    - expect: Successful checkout occurs
  8. -
    - expect: Success page displays message confirming order completion
    - expect: Order confirmation is shown
