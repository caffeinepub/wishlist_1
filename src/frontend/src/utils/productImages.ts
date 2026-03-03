/**
 * Maps product index (mod 7) to the uploaded product image paths.
 * This overrides backend imageUrl values which won't match our uploaded images.
 */
const PRODUCT_IMAGES = [
  "/assets/uploads/77e7db1cfaa122f30cdd3542264cd8af-1.jpg", // burgundy shirt
  "/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-2.jpg", // jacket + skirt
  "/assets/uploads/728ed3a7056f6d549e4713cb5a9fdc99-3.jpg", // baggy vintage pants - brown plaid
  "/assets/uploads/e69659b53c59b7ce39b555473713f573-4.jpg", // cat embroidery shirt
  "/assets/uploads/c06bd491e629cc58123c67f059c56864-5.jpg", // baggy vintage pants - black plaid
  "/assets/uploads/17c0fa49f6b4bb9827425433e5b4caf0-6.jpg", // cat denim skirt
  "/assets/uploads/952129590a0cb934971fb405b1ce688d-7.jpg", // olive baggy pants
] as const;

export function getProductImage(index: number): string {
  return PRODUCT_IMAGES[index % PRODUCT_IMAGES.length];
}

export function formatPrice(cents: bigint): string {
  const amount = Number(cents) / 100;
  return new Intl.NumberFormat("en-SG", {
    style: "currency",
    currency: "SGD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PRODUCT_OVERRIDES: Record<
  number,
  { name?: string; priceCents?: bigint }
> = {
  0: { name: "Burgundy Ribbed Shirt", priceCents: BigInt(199900) },
  1: { name: "Jacket & Skirt Set", priceCents: BigInt(199900) },
  2: { name: "Baggy Vintage Pants", priceCents: BigInt(399900) },
  3: { name: "Cat Embroidery Shirt", priceCents: BigInt(199900) },
  4: { name: "Baggy Vintage Pants", priceCents: BigInt(399900) },
  5: { name: "Cat Denim Skirt", priceCents: BigInt(199900) },
  6: { name: "Baggy Vintage Pants", priceCents: BigInt(399900) },
};
