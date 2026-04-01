# Polymer Shop E-Commerce Purchase Flow Test Plan

## Application Overview

Complete end-to-end test plan for the Polymer Shop e-commerce platform covering product browsing, selection with size/quantity options, adding items to cart, and completing checkout with payment information.

## Test Scenarios

### 1. Complete Purchase Flow

**Seed:** `seed.spec.ts`

#### 1.1. End-to-end purchase - Browse, Select, Add to Cart, and Place Order

**File:** `tests/ecommerce/complete-purchase-flow.spec.ts`

**Steps:**
  1. Navigate to https://shop.polymer-project.org/
    - expect: Homepage loads with product categories visible
    - expect: Shopping cart shows 0 items
  2. Click on Men's T-Shirts category
    - expect: Product listing page displays with 40+ products
    - expect: Each product shows name, price, and image
  3. Click on YouTube Organic Cotton T-Shirt product
    - expect: Product detail page loads
    - expect: Product price shows $14.75
    - expect: Size and Quantity dropdowns are visible
  4. Select Size L from the Size dropdown
    - expect: Size L is selected and displayed
  5. Select Quantity 2 from the Quantity dropdown
    - expect: Quantity 2 is selected and displayed
  6. Click Add to Cart button
    - expect: Success dialog appears with 'Added to cart' message
    - expect: Dialog shows 'View Cart' and 'Checkout' options
    - expect: Shopping cart counter updates to 2 items
  7. Click Checkout button from success dialog
    - expect: Checkout page loads
    - expect: URL changes to /checkout
    - expect: Order summary shows YouTube Organic Cotton T-Shirt at $29.50
  8. Fill in Email field with john.doe@example.com
    - expect: Email is entered successfully
  9. Fill in Phone Number field with 5551234567
    - expect: Phone number is accepted without validation error
  10. Fill in Address field with 123 Main Street
    - expect: Address is entered successfully
  11. Fill in City field with New York
    - expect: City is entered successfully
  12. Fill in State/Province field with NY
    - expect: State is entered successfully
  13. Fill in Zip/Postal Code field with 10001
    - expect: Zip code is entered successfully
  14. Verify Country is set to United States
    - expect: Country dropdown shows United States as selected
  15. Fill in Cardholder Name field with John Doe
    - expect: Cardholder name is entered successfully
  16. Fill in Card Number field with 4111111111111111
    - expect: Card number is entered successfully
  17. Select December from Expiry month dropdown
    - expect: December is selected
  18. Select 2026 from Expiry year dropdown
    - expect: 2026 is selected
  19. Fill in CVV field with 123
    - expect: CVV is entered successfully
  20. Click Place Order button
    - expect: Page navigates to success page
    - expect: URL changes to /checkout/success
    - expect: Page displays Thank you message
    - expect: Page shows Demo checkout process complete
    - expect: Shopping cart resets to 0 items
