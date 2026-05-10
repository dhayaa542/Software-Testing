# Decathlon Germany — End-to-End Test Suite

Automated end-to-end testing project for [decathlon.de](https://www.decathlon.de), built with **Playwright** and **TypeScript** following the **Page Object Model (POM)** design pattern.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Browser automation and test runner |
| TypeScript | Strongly-typed test scripting language |
| Node.js | Runtime environment |
| playwright-extra / stealth | Anti-bot evasion layer |

---

## Project Structure

```
software-testing/
├── pages/                        # Page Object classes
│   ├── BasePage.ts               # Shared base methods (navigation, cookies)
│   ├── NavigationComponent.ts    # Header and category navigation
│   ├── SearchAndFilterPage.ts    # Search bar and product filters
│   ├── ProductPage.ts            # Product detail page interactions
│   └── CartPage.ts               # Shopping cart interactions
│
├── tests/                        # Test suites
│   ├── fixture.ts                # Custom browser setup
│   ├── 1-navigation.spec.ts      # Navigation tests
│   ├── 2-filters.spec.ts         # Filter tests
│   ├── 3-product-page.spec.ts    # Product page tests
│   ├── 4-cart-functionality.spec.ts  # Cart tests
│   └── 5-ui-validation.spec.ts   # UI validation tests
│
├── playwright.config.ts          # Playwright global configuration
└── package.json                  # Project dependencies
```

---

## Prerequisites

- Node.js 18 or higher installed
- Google Chrome installed on the system

---

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## Running the Tests

```bash
# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/1-navigation.spec.ts

# Open the HTML test report
npx playwright show-report
```

---

## Test Suites

### 1. Navigation (`1-navigation.spec.ts`)
- Navigate to Men category
- Navigate to Women category
- Navigate to Sale page
- Verify breadcrumb navigation
- Verify mobile hamburger menu

### 2. Filters (`2-filters.spec.ts`)
- Filter products by size
- Filter products by color
- Filter products by price range
- Clear all active filters

### 3. Product Page (`3-product-page.spec.ts`)
- Verify product title is visible
- Verify price is displayed
- Verify image gallery loads
- Verify size selection works
- Verify color selection works
- Verify add-to-cart button is visible

### 4. Cart Functionality (`4-cart-functionality.spec.ts`)
- Add item to cart
- Remove item from cart
- Update item quantity
- Verify total price is displayed
- Continue shopping button navigation
- Cart persistence after page reload

### 5. UI Validation (`5-ui-validation.spec.ts`)
- Validate that no images have broken src attributes
- Validate main CTA button visibility
- Validate popup close behavior
- Validate loading spinner handling
- Validate consistent layout rendering

---

## Design Pattern: Page Object Model (POM)

Each page or component of the website is represented as a class. Locators and actions are defined inside the class, and test files only call the class methods. This separates test logic from page interaction logic, making the suite maintainable and readable.

```
Test File  →  calls methods from  →  Page Class  →  interacts with  →  Browser
```
