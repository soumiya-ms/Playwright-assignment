# Invalid Email Checkout Validation Test Plan

## Application Overview

Test plan for validating the Polymer Shop e-commerce application's handling of invalid email formats and form validation during the checkout process. This plan focuses on testing the user scenario of attempting to checkout with an invalid email address (missing @ symbol) and verifying that the system properly validates and displays error messages for incomplete form fields.

## Test Scenarios

### 1. Invalid Email Checkout Validation

**Seed:** `seed.spec.ts`

#### 1.1. Add item to cart and attempt checkout with invalid email format

**File:** `tests/ecommerce/invalid-email-checkout.spec.ts`

**Steps:**
  1. Navigate to the Polymer Shop home page (https://shop.polymer-project.org/)
    - expect: Home page loads successfully
    - expect: Page title displays 'Home - SHOP'
    - expect: Shopping cart shows '0 items'
    - expect: Four product categories are visible: Men's Outerwear, Ladies Outerwear, Men's T-Shirts, Ladies T-Shirts
  2. Click on 'Men's T-Shirts' category link
    - expect: Product listing page loads
    - expect: Page URL changes to '/list/mens_tshirts'
    - expect: Page displays 40 products in a list
    - expect: Category heading 'Men's T-Shirts' is visible
  3. Click on the first product 'YouTube Organic Cotton T-Shirt - Grey'
    - expect: Product detail page loads
    - expect: Product title displays 'YouTube Organic Cotton T-Shirt - Grey'
    - expect: Product price shows '$14.75'
    - expect: Size dropdown defaults to 'M'
    - expect: Quantity dropdown defaults to '1'
    - expect: 'Add to Cart' button is visible
  4. Click 'Add to Cart' button
    - expect: Add-to-cart dialog appears with 'Added to cart' message
    - expect: Shopping cart counter updates to '1 item'
    - expect: Dialog provides options to 'View Cart' and 'Checkout'
  5. Click 'Checkout' button from the dialog
    - expect: Checkout page loads successfully
    - expect: Page URL changes to '/checkout'
    - expect: Page displays 'Checkout' heading
    - expect: Order summary shows the product 'YouTube Organic Cotton T-Shirt - Grey' with price '$14.75'
    - expect: Form sections are visible: Account Information, Shipping Address, Billing Address, Payment Method
  6. Leave all checkout form fields empty
    - expect: Email field is empty
    - expect: Phone field is empty
    - expect: Address field is empty
    - expect: City field is empty
    - expect: State/Province field is empty
    - expect: Zip/Postal Code field is empty
    - expect: Cardholder Name field is empty
    - expect: Card Number field is empty
    - expect: CVV field is empty
  7. Type invalid email format 'johnATexample.com' in the Email field (missing @ symbol)
    - expect: Email text field contains 'johnATexample.com'
    - expect: Text is accepted by the input field without immediate rejection
  8. Click 'Place Order' button without filling any other required fields
    - expect: Form validation is triggered
    - expect: Invalid Email error message appears below Email field: 'Invalid Email'
    - expect: Invalid Phone Number error message appears below Phone field: 'Invalid Phone Number'
    - expect: Invalid Address error message appears below Address field: 'Invalid Address'
    - expect: Invalid City error message appears below City field: 'Invalid City'
    - expect: Invalid State/Province error message appears below State/Province field: 'Invalid State/Province'
    - expect: Invalid Zip/Postal Code error message appears below Zip/Postal Code field: 'Invalid Zip/Postal Code'
    - expect: Invalid Cardholder Name error message appears below Cardholder Name field: 'Invalid Cardholder Name'
    - expect: Invalid Card Number error message appears below Card Number field: 'Invalid Card Number'
    - expect: Invalid CVV error message appears below CVV field: 'Invalid CVV'
    - expect: Page does not proceed to success/confirmation page
    - expect: Order is not placed
  9. Clear the Email field and enter a properly formatted email 'john@example.com'
    - expect: Email field contains 'john@example.com'
    - expect: Invalid Email error message disappears

#### 1.2. Invalid email variations and edge cases

**File:** `tests/ecommerce/invalid-email-variations.spec.ts`

**Steps:**
  1. Navigate to checkout page with item in cart (follow steps 1-5 from previous test)
    - expect: Checkout page loads with product and form visible
  2. Test email format: 'johnexample@com' (missing dot before TLD)
    - expect: Field accepts the input
    - expect: When Place Order is clicked, validation either accepts or rejects the format consistently
  3. Clear and test email format: 'john.example@.com' (missing domain name)
    - expect: Field accepts the input
    - expect: When Place Order is clicked, validation shows error
  4. Clear and test email format: '@example.com' (no local part)
    - expect: Field accepts the input
    - expect: When Place Order is clicked, validation shows error
  5. Clear and test email format: 'john@example' (no TLD)
    - expect: Field accepts the input
    - expect: When Place Order is clicked, validation shows error
  6. Clear and test email format: 'john.doe@example.co.uk' (valid format with subdomain)
    - expect: Field accepts the input
    - expect: When Place Order is clicked with all other valid fields, validation should pass for email

#### 1.3. Checkout validation with partial form completion

**File:** `tests/ecommerce/checkout-partial-validation.spec.ts`

**Steps:**
  1. Navigate to checkout page with item in cart
    - expect: Checkout page loads with form sections visible
  2. Enter invalid email 'john@test' in Email field
    - expect: Email field contains 'john@test'
  3. Enter valid phone number '555-1234567' in Phone field
    - expect: Phone field contains '555-1234567'
  4. Leave Address, City, State, Zip fields empty
    - expect: Fields remain empty
  5. Fill in Cardholder Name 'John Doe'
    - expect: Cardholder Name field contains 'John Doe'
  6. Leave Card Number empty
    - expect: Card Number field is empty
  7. Click 'Place Order' button
    - expect: Form validation is triggered
    - expect: Multiple validation errors are displayed for empty/invalid fields
    - expect: System shows which specific fields failed validation
    - expect: Order is not submitted
  8. Verify that email validation is specifically highlighted as 'Invalid Email'
    - expect: Error message for email field clearly indicates email format issue
    - expect: Other field errors are also displayed separately

#### 1.4. Cart persistence and form state during navigation

**File:** `tests/ecommerce/cart-persistence-validation.spec.ts`

**Steps:**
  1. Add product to cart and navigate to checkout with invalid email entered
    - expect: Checkout page loads with form filled as specified
  2. Click back button or navigate away from checkout
    - expect: User returns to previous page without form being submitted
  3. Navigate back to checkout
    - expect: Cart still contains 1 item
    - expect: Form fields have been reset to empty state OR preserved state (verify actual behavior)
