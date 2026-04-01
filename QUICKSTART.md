# Quick Start Guide - E-Commerce POM Test Suite

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js 16+ installed
- Project initialized with Playwright

### Step 1: Review the Page Objects

The test uses **6 reusable page objects**:

```
tests/pages/
├── HomePage.ts              # Home page interactions
├── ProductListingPage.ts    # Product list/category page
├── ProductDetailPage.ts     # Product detail page
├── CheckoutPage.ts          # Checkout form
├── AddToCartDialog.ts       # Success dialog
└── SuccessPage.ts           # Order confirmation page
```

### Step 2: Understand the Test Structure

The main test file: `tests/ecommerce/complete-purchase-flow.spec.ts`

**Basic structure:**
```typescript
test.describe('Complete Purchase Flow', () => {
  test('End-to-end purchase - Browse, Select, Add to Cart, and Place Order', async ({ page }) => {
    // 1. Create page objects
    const homePage = new HomePage(page);
    
    // 2. Navigate and interact
    await homePage.goto();
    
    // 3. Assert expectations
    expect(something).toBe(expected);
  });
});
```

### Step 3: Run the Test

```bash
# Run the test
npx playwright test tests/ecommerce/complete-purchase-flow.spec.ts

# Run with browser visible
npx playwright test --headed

# Run in UI mode (interactive)
npx playwright test --ui

# Run in debug mode
npx playwright test --debug
```

### Step 4: View Test Results

After running:
- Terminal output shows pass/fail status
- HTML report generated: `playwright-report/index.html`
- Screenshots/videos saved if test fails

## 📖 Understanding Page Objects

### HomePage Example
```typescript
const homePage = new HomePage(page);

// Navigate to home
await homePage.goto();

// Click category
await homePage.clickMensTShirts();

// Get cart count
const count = await homePage.getShoppingCartCount();
```

### ProductDetailPage Example
```typescript
const productDetailPage = new ProductDetailPage(page);

// Select product options
await productDetailPage.selectSize('L');
await productDetailPage.selectQuantity('2');

// Get selected values
const size = await productDetailPage.getSelectedSize(); // 'L'
const qty = await productDetailPage.getSelectedQuantity(); // '2'

// Add to cart
await productDetailPage.clickAddToCart();
```

### CheckoutPage Example
```typescript
const checkoutPage = new CheckoutPage(page);

// Fill individual fields
await checkoutPage.fillEmail('john@example.com');
await checkoutPage.fillPhone('5551234567');

// Or use convenience method
await checkoutPage.fillShippingInformation(
  email, phone, address, city, state, zip
);

// Fill payment
await checkoutPage.fillPaymentInformation(
  name, cardNumber, month, year, cvv
);

// Submit order
await checkoutPage.clickPlaceOrder();
```

## 🔄 Test Flow Summary

| Step | Action | Page Object |
|------|--------|-------------|
| 1 | Navigate home | `HomePage` |
| 2 | Browse Men's T-Shirts | `HomePage` |
| 3 | Click product | `ProductListingPage` |
| 4-5 | Select size & quantity | `ProductDetailPage` |
| 6 | Add to cart | `ProductDetailPage` |
| 7 | View success dialog | `AddToCartDialog` |
| 8 | Navigate to checkout | `AddToCartDialog` |
| 9-14 | Fill shipping info | `CheckoutPage` |
| 15-19 | Fill payment info | `CheckoutPage` |
| 20 | Place order | `CheckoutPage` |
| 21-22 | Verify success | `SuccessPage` |

## 📊 Test Verifications

The test checks:
- ✅ Pages load at correct URLs
- ✅ Form fields accept input
- ✅ Cart counter updates
- ✅ Product selections persist
- ✅ Order total is correct
- ✅ Success page appears
- ✅ Cart resets after order

## 🛠️ Modifying Test Data

Edit `tests/test-data.ts`:

```typescript
export const CUSTOMER_DATA = {
  email: 'newemail@example.com',      // Change email
  phone: '9999999999',                  // Change phone
  address: 'New Address',               // Change address
  city: 'New City',                     // Change city
  state: 'CA',                          // Change state
  zip: '90210',                         // Change zip
  country: 'United States',             // Keep or change country
};
```

## 🔑 Key Concepts

### Page Objects
**What:** Classes that represent a page and encapsulate its locators and interactions  
**Why:** Makes tests maintainable and readable  
**How:** Create a class, define locators, add methods

### Locators
**Semantic locators** (preferred):
```typescript
page.getByRole('button', { name: 'Add to Cart' })
page.getByLabel('Size')
page.getByPlaceholder('Email')
```

### Wait Strategies
```typescript
// Wait for URL change
await page.waitForURL('**/checkout');

// Wait for element visibility
await element.waitFor({ state: 'visible' });

// Wait for element to be clickable
await element.click();  // Automatically waits
```

### Assertions
```typescript
expect(value).toBe('expected');
expect(text).toContain('partial match');
expect(count).toBeGreaterThan(0);
```

## 📁 File Organization

```
tests/
├── ecommerce/
│   ├── complete-purchase-flow.spec.ts          # Main test
│   ├── complete-purchase-flow-with-data.spec.ts # Test with logging
│   └── README.md                               # Detailed docs
├── pages/
│   ├── HomePage.ts
│   ├── ProductListingPage.ts
│   ├── ProductDetailPage.ts
│   ├── CheckoutPage.ts
│   ├── AddToCartDialog.ts
│   └── SuccessPage.ts
├── test-data.ts                      # Test data constants
└── POM-IMPLEMENTATION-SUMMARY.md     # Implementation overview
```

## 🎯 Common Tasks

### Run single test file
```bash
npx playwright test tests/ecommerce/complete-purchase-flow.spec.ts
```

### Run all tests in directory
```bash
npx playwright test tests/ecommerce/
```

### Run with specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Update snapshots
```bash
npx playwright test --update-snapshots
```

### Run with verbose output
```bash
npx playwright test --reporter=list
```

## 🐛 Troubleshooting

### Test times out
**Problem:** Page takes too long to load  
**Solution:** Increase timeout in playwright.config.ts:
```typescript
timeout: 30000, // 30 seconds
```

### Can't find element
**Problem:** Locator doesn't match element  
**Solution:** 
1. Check if element exists on page
2. Verify selector is correct
3. Wait for element to load: `await element.waitFor()`

### Test passes locally but fails in CI
**Problem:** Environment differences  
**Solution:**
1. Check base URL matches
2. Ensure test data is valid
3. Verify no hardcoded waits

### Form validation errors
**Problem:** "Invalid Phone Number" error  
**Solution:** Use format without dashes: `5551234567`

## 📚 Next Steps

1. **Run the test** - Execute the test to see it in action
2. **Review page objects** - Understand how they work
3. **Modify test data** - Customize for your needs
4. **Add new tests** - Create additional test scenarios
5. **Integrate to CI/CD** - Set up automated runs

## 🎓 Learning More

- **Playwright Docs:** https://playwright.dev
- **POM Pattern:** https://playwright.dev/docs/pom
- **Locators Guide:** https://playwright.dev/docs/locators
- **Assertions:** https://playwright.dev/docs/test-assertions

## 💡 Tips

- ✨ Use `--ui` flag to see test execution visually
- 📸 Check videos in `test-results/` if test fails
- 🔍 Use `--debug` flag to step through test
- 📝 Add `console.log()` for debugging
- ⏱️ Don't use `page.waitForTimeout()` - use proper waits
- 🎯 Keep tests focused on single user journey

---

**Ready to test?**
```bash
npx playwright test tests/ecommerce/complete-purchase-flow.spec.ts --headed
```

Enjoy testing! 🎉
