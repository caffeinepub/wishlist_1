import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Loader2,
  RotateCcw,
  Shield,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useGetProductById, useGetProducts } from "../hooks/useQueries";
import { formatPrice } from "../utils/productImages";

const TRUST_SIGNALS = [
  { icon: Shield, label: "Quality Guaranteed", desc: "Every piece is vetted" },
  { icon: Truck, label: "Free Shipping", desc: "Orders over $75" },
  { icon: RotateCcw, label: "30-Day Returns", desc: "No questions asked" },
];

export function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);

  const { data: product, isLoading, isError } = useGetProductById(productId);
  const { data: allProducts = [] } = useGetProducts();
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L" | null>(
    null,
  );
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [buying, setBuying] = useState(false);

  const imageUrl = product?.imageUrl ?? null;
  const displayName = product?.name ?? "";
  const displayPrice = product?.priceCents ?? BigInt(0);

  // Related products (excluding current)
  const related = allProducts
    .filter((p) => p.id.toString() !== id)
    .filter((p) => p.category === product?.category || true)
    .slice(0, 4);

  async function handleAddToCart() {
    if (!product) return;
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    setAdding(true);
    try {
      await addItem(product.id, BigInt(quantity), selectedSize);
    } finally {
      setAdding(false);
    }
  }

  async function handleBuyNow() {
    if (!product) return;
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    setBuying(true);
    try {
      await addItem(product.id, BigInt(quantity), selectedSize);
      // Navigate to cart after adding
      window.location.href = "/cart";
    } finally {
      setBuying(false);
    }
  }

  if (isError) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Product not found.</p>
          <Button asChild variant="outline" className="rounded-sm">
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        {/* Back */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </Link>

        {/* Main product section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="aspect-square bg-wishlist-cream rounded-sm overflow-hidden"
          >
            {isLoading || !imageUrl ? (
              <Skeleton className="w-full h-full rounded-sm" />
            ) : (
              <img
                src={imageUrl}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : product ? (
              <>
                <p className="text-xs tracking-brand uppercase text-muted-foreground mb-3">
                  {product.category}
                </p>
                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3 text-balance">
                  {displayName}
                </h1>
                <p className="text-2xl font-semibold mb-6">
                  {formatPrice(displayPrice)}
                </p>

                <Separator className="mb-6" />

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Features */}
                {product.features.length > 0 && (
                  <ul className="space-y-2 mb-8">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <Check className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Size selector */}
                <div className="mb-6">
                  <span className="text-xs text-muted-foreground uppercase tracking-wide block mb-3">
                    Size
                  </span>
                  <div className="flex gap-2">
                    {(
                      [
                        { label: "Small", value: "S" },
                        { label: "Medium", value: "M" },
                        { label: "Large", value: "L" },
                      ] as const
                    ).map(({ label, value }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setSelectedSize(value)}
                        aria-label={label}
                        aria-pressed={selectedSize === value}
                        data-ocid={`product.size_${value.toLowerCase()}_button`}
                        className={`w-12 h-12 text-sm font-medium rounded-sm border transition-colors ${
                          selectedSize === value
                            ? "border-foreground bg-foreground text-background"
                            : "border-border text-foreground hover:border-foreground/60"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">
                    Qty
                  </span>
                  <div className="flex items-center border border-border rounded-sm">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-accent transition-colors text-sm"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm font-medium">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(Number(product.stock), q + 1),
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-accent transition-colors text-sm"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {Number(product.stock)} in stock
                  </span>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Button
                    onClick={handleAddToCart}
                    disabled={adding || Number(product.stock) === 0}
                    variant="outline"
                    size="lg"
                    className="flex-1 rounded-sm border-foreground/40 hover:bg-foreground hover:text-background transition-colors h-12 text-sm font-medium"
                    data-ocid="product.add_to_cart_button"
                  >
                    {adding ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <ShoppingBag className="w-4 h-4 mr-2" />
                    )}
                    {adding ? "Adding..." : "Add to Cart"}
                  </Button>
                  <Button
                    onClick={handleBuyNow}
                    disabled={buying || Number(product.stock) === 0}
                    size="lg"
                    className="flex-1 rounded-sm bg-foreground text-background hover:bg-foreground/90 h-12 text-sm font-medium"
                    data-ocid="product.buy_now_button"
                  >
                    {buying ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    {buying ? "Processing..." : "Buy Now"}
                  </Button>
                </div>

                {/* Trust signals */}
                <div className="border border-border rounded-sm divide-y divide-border">
                  {TRUST_SIGNALS.map((signal) => (
                    <div
                      key={signal.label}
                      className="flex items-center gap-3 px-4 py-3"
                    >
                      <signal.icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium">{signal.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {signal.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && !isLoading && (
          <section className="mt-24">
            <h2 className="text-xl font-semibold tracking-tight mb-8">
              You might also like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard
                  key={p.id.toString()}
                  product={p}
                  ocid={`shop.product_card.${i + 1}`}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
