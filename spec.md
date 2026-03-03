# Terrence Tan Lee (Wishlist)

## Current State
A premium e-commerce site branded "Wishlist" with placeholder product images (generated assets), backend-driven product catalog, and contact details referencing New York/US and hello@wishlist.co. The product images use a utility (productImages.ts) that maps product indices to 6 generated image files. Brand name "Wishlist" appears in Navigation, Footer, About, and various page text.

## Requested Changes (Diff)

### Add
- 7 new uploaded product images staged at /assets/uploads/ paths
- Singapore as location on Contact page

### Modify
- Brand name everywhere: "Wishlist" → "Terrence Tan Lee"
- Product images utility: replace 6 old generated images with 7 new uploaded images
- Hero image on HomePage: replace generated hero with one of the new uploaded images
- About page studio image: replace generated about-studio with one of the new uploaded images
- Product catalog displayed names/prices:
  - Pants products: name = "Baggy Vintage Pants", price = 3,999 (SGD)
  - Shirts products: price = 1,999 (SGD)
- Contact page: email updated to reflect Terrence Tan Lee brand, location changed to Singapore
- Footer: brand name, copyright updated
- Navigation: logo text updated
- formatPrice utility: change currency from USD to SGD

### Remove
- All references to old generated images (hero-collection, product-wallet, product-mug, product-watch, product-candle, product-notebook, product-blanket, about-studio)
- All "Wishlist" brand name references (text, hrefs, aria-labels)
- New York / United States location references
- hello@wishlist.co email

## Implementation Plan
1. Update productImages.ts: replace PRODUCT_IMAGES array with 7 new uploaded image paths, change formatPrice to use SGD currency
2. Update Navigation.tsx: change "Wishlist" logo text to "Terrence Tan Lee"
3. Update Footer.tsx: change "Wishlist" brand name and copyright to "Terrence Tan Lee"
4. Update HomePage.tsx: replace hero image src with one of the new uploaded images
5. Update AboutPage.tsx: replace studio image src with one of the new uploaded images, update brand story text references
6. Update ContactPage.tsx: update email to terrencetanlee@gmail.com, location to Singapore
7. Update backend seed data or frontend overrides for product names/prices for Pants (Baggy Vintage Pants, 3999) and Shirts (1999)
