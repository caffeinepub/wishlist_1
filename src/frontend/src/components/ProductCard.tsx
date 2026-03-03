import { Link } from "@tanstack/react-router";
import { Loader2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "../backend.d.ts";
import { useCart } from "../context/CartContext";
import {
  PRODUCT_OVERRIDES,
  formatPrice,
  getProductImage,
} from "../utils/productImages";

interface ProductCardProps {
  product: Product;
  index: number;
  ocid?: string;
}

export function ProductCard({ product, index, ocid }: ProductCardProps) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);

  const imageUrl = getProductImage(index);
  const override =
    PRODUCT_OVERRIDES[index % Object.keys(PRODUCT_OVERRIDES).length] ?? {};
  const displayName = override.name ?? product.name;
  const displayPrice = override.priceCents ?? product.priceCents;

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addItem(product.id);
    } finally {
      setAdding(false);
    }
  }

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id.toString() }}
      className="block"
      data-ocid={ocid}
    >
      <article className="product-card bg-card rounded-sm overflow-hidden group cursor-pointer shadow-[0_2px_12px_-2px_rgba(0,0,0,0.06)]">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-wishlist-cream">
          <img
            src={imageUrl}
            alt={displayName}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Hover overlay */}
          <div className="add-to-cart-overlay absolute inset-x-0 bottom-0 p-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={adding}
              className="w-full bg-background text-foreground text-xs py-2.5 px-4 font-semibold tracking-wide uppercase hover:bg-foreground hover:text-background transition-all duration-200 flex items-center justify-center gap-2 rounded-sm shadow-sm"
              aria-label={`Add ${displayName} to cart`}
            >
              {adding ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ShoppingBag className="w-3.5 h-3.5" />
              )}
              {adding ? "Adding…" : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="px-4 pt-4 pb-5">
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.12em] mb-2">
            {product.category}
          </p>
          <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug mb-3">
            {displayName}
          </h3>
          <p className="text-base font-semibold text-foreground tracking-tight">
            {formatPrice(displayPrice)}
          </p>
        </div>
      </article>
    </Link>
  );
}
