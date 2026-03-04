import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Loader2, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useGetProducts } from "../hooks/useQueries";
import { formatPrice } from "../utils/productImages";

export function CartPage() {
  const {
    cartItems,
    isLoading: cartLoading,
    updateQuantity,
    removeItem,
  } = useCart();
  const { data: allProducts = [], isLoading: productsLoading } =
    useGetProducts();

  const [removingId, setRemovingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const isLoading = cartLoading || productsLoading;

  // Enrich cart items with product data
  const enrichedItems = cartItems.map((item) => {
    const product = allProducts.find(
      (p) => p.id.toString() === item.productId.toString(),
    );
    return {
      ...item,
      product,
      imageUrl: product?.imageUrl ?? "",
    };
  });

  const subtotalCents = enrichedItems.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + Number(item.product.priceCents) * Number(item.quantity);
  }, 0);

  const subtotal = formatPrice(BigInt(subtotalCents));

  async function handleRemove(productId: bigint, size: string) {
    const key = productId.toString();
    setRemovingId(key);
    try {
      await removeItem(productId, size);
    } finally {
      setRemovingId(null);
    }
  }

  async function handleQuantityChange(
    productId: bigint,
    newQty: number,
    size: string,
  ) {
    if (newQty < 1) return;
    const key = productId.toString();
    setUpdatingId(key);
    try {
      await updateQuantity(productId, BigInt(newQty), size);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-2">
            Review
          </p>
          <h1 className="text-4xl font-semibold tracking-tight mb-10">
            Your Cart
          </h1>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            {["sk-cart-1", "sk-cart-2", "sk-cart-3"].map((key) => (
              <div key={key} className="flex gap-4 py-6 border-b border-border">
                <Skeleton className="w-20 h-20 rounded-sm flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-3 w-1/4" />
                  <Skeleton className="h-8 w-24" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : enrichedItems.length === 0 ? (
          <div
            className="py-24 text-center flex flex-col items-center gap-6"
            data-ocid="cart.empty_state"
          >
            <div className="w-16 h-16 border border-border rounded-sm flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-base font-medium mb-1">Your cart is empty</p>
              <p className="text-sm text-muted-foreground">
                Discover something worth adding.
              </p>
            </div>
            <Button
              asChild
              className="rounded-sm bg-foreground text-background hover:bg-foreground/90"
            >
              <Link to="/shop">
                Continue Shopping
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="popLayout">
                {enrichedItems.map((item, index) => (
                  <motion.div
                    key={item.productId.toString()}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-5 py-6 border-b border-border"
                    data-ocid={`cart.item.${index + 1}`}
                  >
                    {/* Image */}
                    <Link
                      to="/product/$id"
                      params={{ id: item.productId.toString() }}
                      className="flex-shrink-0"
                    >
                      <div className="w-20 h-20 bg-wishlist-cream rounded-sm overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.product?.name ?? "Product"}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                        {item.product?.category ?? ""}
                      </p>
                      <Link
                        to="/product/$id"
                        params={{ id: item.productId.toString() }}
                        className="text-sm font-medium hover:text-muted-foreground transition-colors line-clamp-2"
                      >
                        {item.product?.name ?? "Product"}
                      </Link>
                      {item.size && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Size: {item.size}
                        </p>
                      )}

                      {/* Quantity controls */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-border rounded-sm">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.productId,
                                Number(item.quantity) - 1,
                                item.size,
                              )
                            }
                            disabled={
                              updatingId === item.productId.toString() ||
                              Number(item.quantity) <= 1
                            }
                            className="w-7 h-7 flex items-center justify-center text-sm hover:bg-accent transition-colors disabled:opacity-40"
                            aria-label="Decrease quantity"
                            data-ocid={`cart.quantity_decrease_button.${index + 1}`}
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm">
                            {updatingId === item.productId.toString() ? (
                              <Loader2 className="w-3 h-3 animate-spin mx-auto" />
                            ) : (
                              Number(item.quantity)
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(
                                item.productId,
                                Number(item.quantity) + 1,
                                item.size,
                              )
                            }
                            disabled={updatingId === item.productId.toString()}
                            className="w-7 h-7 flex items-center justify-center text-sm hover:bg-accent transition-colors disabled:opacity-40"
                            aria-label="Increase quantity"
                            data-ocid={`cart.quantity_increase_button.${index + 1}`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleRemove(item.productId, item.size)
                          }
                          disabled={removingId === item.productId.toString()}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                          aria-label="Remove item"
                          data-ocid={`cart.remove_button.${index + 1}`}
                        >
                          {removingId === item.productId.toString() ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold">
                        {item.product
                          ? formatPrice(
                              BigInt(
                                Number(item.product.priceCents) *
                                  Number(item.quantity),
                              ),
                            )
                          : "—"}
                      </p>
                      {Number(item.quantity) > 1 && item.product && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatPrice(item.product.priceCents)} each
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-wishlist-cream rounded-sm p-6 sticky top-24">
                <h2 className="text-sm font-semibold uppercase tracking-wide mb-6">
                  Order Summary
                </h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-muted-foreground">
                      {subtotalCents >= 7500
                        ? "Free"
                        : "Calculated at checkout"}
                    </span>
                  </div>
                </div>
                <Separator className="mb-6" />
                <div className="flex justify-between text-sm font-semibold mb-6">
                  <span>Total</span>
                  <span>{subtotal}</span>
                </div>
                <Button
                  asChild
                  className="w-full rounded-sm bg-foreground text-background hover:bg-foreground/90 h-11 text-sm font-medium"
                  data-ocid="cart.checkout_button"
                >
                  <Link to="/checkout">
                    Proceed to Checkout
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Link
                  to="/shop"
                  className="block text-center text-xs text-muted-foreground hover:text-foreground transition-colors mt-4"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
