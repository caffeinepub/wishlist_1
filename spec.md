# Wishlist

## Current State

Full e-commerce site with:
- 10 products across 4 categories (Pants, Shirts, Sets, Skirts), seeded from `seedProducts()` in the backend
- `seedProducts()` is only called in `postupgrade` — which does NOT run on a fresh canister (first install after draft expiry)
- This causes the "No products found" issue every time the draft expires and a new canister starts fresh
- All product images are in `/assets/uploads/`
- Admin dashboard at `/admin` with password `wishlist2024`
- Checkout with phone number, COD payment, Singapore-only notice, 14-18 day delivery
- Orders stored with no limit, paginated 25 per page
- ShippingInfo type has name, email, address (phone is appended into address string)

## Requested Changes (Diff)

### Add
- Call `seedProducts()` at actor initialization time so products are seeded on fresh canister installs (not just upgrades)

### Modify
- Backend: ensure `seedProducts()` is called both on init (actor body level) and in `postupgrade`, so products always appear regardless of whether it's a fresh deploy or an upgrade
- Pricing: Pants S$3,999 (priceCents = 399900), Shirts S$1,999 (priceCents = 199900) — already correct, confirm unchanged

### Remove
- Nothing

## Implementation Plan

1. Regenerate backend Motoko code — same logic as current but with `seedProducts()` called at actor body level (initialization), in addition to `postupgrade`
2. Keep all existing features: products, cart, orders, admin, contact, ShippingInfo type unchanged
3. No frontend changes needed
