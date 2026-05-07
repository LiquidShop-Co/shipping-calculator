# Shipping Calculator

> **Real-time shipping rates on the product page.**

A native Shopify shipping estimator using Shopify's Cart API to fetch live carrier rates — customers enter their zip code and see costs before checkout. No app, no monthly fee.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-OS%202.0-96BF48)](https://shopify.dev/docs/themes/os20)
[![Free Download](https://img.shields.io/badge/Download-Free-brightgreen)](https://liquidshop.co/script/shipping-calculator)

---

## The Problem

Customers abandon carts because they can't see shipping costs upfront. Shipping calculator apps charge $15/month and make slow external API calls that hurt your page speed.

## The Solution

A native shipping estimator using **Shopify's built-in Cart API** to fetch live carrier-calculated rates. Renders server-side, works with your existing shipping setup, zero external dependencies.

---

## Features

- ✅ Zip/postal code based rate lookup
- ✅ Real-time carrier-calculated rates (uses your actual Shopify shipping config)
- ✅ Free shipping threshold progress bar
- ✅ Multi-currency support
- ✅ Estimated delivery date display
- ✅ Zero external API calls

## Tech Specs

| Property | Value |
|---|---|
| **Language** | Liquid + Vanilla JS + CSS |
| **Weight** | 3.4kb |
| **Theme Compat** | Shopify OS 2.0 (Dawn-ready) |
| **JS Required** | Yes (Cart API) |
| **API Version** | 2024-01+ |
| **Replaces** | Shipping Calculator apps (~$15/mo) |

---

## Prerequisites

- Carrier-calculated shipping must be enabled on your Shopify plan (Basic and above)
- Shipping zones must be configured in **Admin → Settings → Shipping and delivery**

---

## Installation

### Option 1 — Self Install (Free)

1. Copy `section-shipping-calc.liquid` into your theme's `sections/` folder
2. Copy `shipping-calc.css` into your theme's `assets/` folder
3. Copy `shipping-calc.js` into your theme's `assets/` folder
4. Add the section to your product page template
5. Reference assets in your theme layout:
   ```liquid
   {{ 'shipping-calc.css' | asset_url | stylesheet_tag }}
   {{ 'shipping-calc.js' | asset_url | script_tag }}
   ```

### Option 2 — Professional Installation ($20)

Let our team handle it within 24 hours.
👉 [Request Installation](https://liquidshop.co/script/shipping-calculator)

---

## File Structure

```
shipping-calculator/
├── section-shipping-calc.liquid   ← Main section (add to sections/)
├── shipping-calc.css              ← Styles (add to assets/)
├── shipping-calc.js               ← Cart API logic (add to assets/)
└── README.md
```

---

## License

MIT © [LiquidShop by Vsteq Softwares Private Limited](https://liquidshop.co)

Free to use, modify, and distribute. See [LICENSE](LICENSE) for full terms.

---

## More Free Tools

Visit **[liquidshop.co](https://liquidshop.co)** for the full collection of native Liquid tools that replace Shopify apps.
