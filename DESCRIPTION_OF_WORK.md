# Description of Work

## Project Overview

This project is a professional end-to-end (E2E) automated testing suite for the Decathlon Germany website (`decathlon.de`). The goal was to design, build, and execute a comprehensive test framework that validates the core functionality of the website — including navigation, product search, filtering, cart management, and UI correctness — using industry-standard tools and best practices.

---

## Objectives

- Automate real user journeys on a live e-commerce website
- Apply the **Page Object Model (POM)** design pattern to ensure clean, maintainable, and scalable code
- Cover five distinct functional areas with 26 individual test cases
- Produce an automated HTML report of all test results

---

## Methodology

### Framework: Playwright with TypeScript

Playwright was chosen as the testing framework because it provides:
- Cross-browser support (Chromium, Firefox, WebKit)
- Built-in waiting and retry mechanisms
- A rich, easy-to-use API for web interactions
- An integrated HTML test reporter

TypeScript was used as the scripting language to provide type safety and better code structure compared to plain JavaScript.

### Design Pattern: Page Object Model (POM)

The Page Object Model pattern was applied throughout the project. Every section of the website that is interacted with has a corresponding TypeScript class in the `pages/` directory:

| Class | Represents |
|---|---|
| `BasePage` | Common functionality shared by all pages |
| `NavigationComponent` | The site header, category links, and breadcrumbs |
| `SearchAndFilterPage` | The search bar and filter panel on search results |
| `ProductPage` | An individual product detail page |
| `CartPage` | The shopping cart page |

Test files in the `tests/` directory only call methods on these classes, never interacting with the browser directly. This makes tests shorter, more readable, and easier to maintain when the website changes.

---

## Test Coverage (26 Tests Total)

| Test Suite | Area | Tests |
|---|---|---|
| `1-navigation.spec.ts` | Site Navigation | 5 |
| `2-filters.spec.ts` | Search & Filtering | 4 |
| `3-product-page.spec.ts` | Product Detail Page | 6 |
| `4-cart-functionality.spec.ts` | Shopping Cart | 6 |
| `5-ui-validation.spec.ts` | UI & Layout | 5 |

### Key Scenarios Tested

- Navigating to different category pages (Men, Women, Sale)
- Verifying page titles and breadcrumb trails after navigation
- Checking mobile responsive hamburger menu
- Searching for products and landing on search results
- Applying Size, Color, and Price filters and confirming they activate
- Clearing active filters and confirming the URL changes
- Searching for a product, navigating to its detail page, and verifying elements
- Adding a product to the cart and verifying it appears
- Removing an item from the cart
- Reloading the cart page and checking persistence
- Verifying all images have valid `src` attributes (no broken images)
- Verifying the loading spinner disappears before tests interact with elements

---

## Technical Challenges

### Cloudflare Bot Protection
The Decathlon website is protected by Cloudflare Turnstile, an advanced bot-detection system. During testing sessions, the automated browser was flagged, requiring manual verification. To mitigate this, the test fixture was configured with:
- `headless: false` — the browser runs visibly, matching real user behavior
- `slowMo: 2000` — a 2-second delay between all actions, mimicking human interaction speed
- Anti-automation flags (`--disable-blink-features=AutomationControlled`) to prevent Chromium from advertising itself as an automated browser
- `puppeteer-extra-plugin-stealth` — a stealth plugin that patches common browser properties that bots reveal

### Dynamic and Reactive UI
The Decathlon website uses a modern JavaScript framework (Vue/React), meaning many elements are rendered dynamically. To handle this:
- `waitForLoadState("domcontentloaded")` is used after every navigation action
- `waitFor({ state: "visible" })` is used before interacting with elements
- `.catch(() => {})` is used as a safe fallback on optional interactions to prevent test crashes

---

## Tools and Dependencies

| Package | Version | Role |
|---|---|---|
| `@playwright/test` | ^1.59.1 | Core testing framework |
| `playwright-extra` | ^4.3.6 | Playwright wrapper for plugin support |
| `puppeteer-extra-plugin-stealth` | ^2.11.2 | Anti-bot-detection plugin |
| `typescript` | (via Playwright) | Scripting language |

---

## Deliverables

- Full source code of the test suite in the `pages/` and `tests/` directories
- `playwright.config.ts` — global test configuration
- `README.md` — setup and execution instructions
- `DESCRIPTION_OF_WORK.md` — this document
- `PRESENTATION_NOTES.md` — slide-by-slide presenter notes
- `CODE_EXPLANATION.md` — line-by-line explanation of all code
