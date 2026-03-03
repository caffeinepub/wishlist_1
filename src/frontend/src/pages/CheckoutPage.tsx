import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { usePlaceOrder } from "../hooks/useQueries";
import { useGetProducts } from "../hooks/useQueries";
import { formatPrice, getProductImage } from "../utils/productImages";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { data: allProducts = [] } = useGetProducts();
  const placeOrderMutation = usePlaceOrder();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const enrichedItems = cartItems.map((item, index) => {
    const product = allProducts.find(
      (p) => p.id.toString() === item.productId.toString(),
    );
    const productIndex = allProducts.findIndex(
      (p) => p.id.toString() === item.productId.toString(),
    );
    return {
      ...item,
      product,
      imageUrl: getProductImage(productIndex >= 0 ? productIndex : index),
    };
  });

  const subtotalCents = enrichedItems.reduce((sum, item) => {
    if (!item.product) return sum;
    return sum + Number(item.product.priceCents) * Number(item.quantity);
  }, 0);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      // Focus first error field
      const firstError = Object.keys(errors)[0];
      document.getElementById(`checkout-${firstError}`)?.focus();
      return;
    }

    try {
      await placeOrderMutation.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      });
      navigate({ to: "/order-confirmation" });
    } catch {
      toast.error("Could not place order. Please try again.");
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
            Secure Checkout
          </p>
          <h1 className="text-4xl font-semibold tracking-tight mb-10">
            Checkout
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="text-sm font-semibold uppercase tracking-wide mb-6">
                Shipping Information
              </h2>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <Label
                    htmlFor="checkout-name"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="checkout-name"
                    type="text"
                    placeholder="Jane Smith"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className={`rounded-sm h-11 ${errors.name ? "border-destructive" : ""}`}
                    data-ocid="checkout.name_input"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <Label
                    htmlFor="checkout-email"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className={`rounded-sm h-11 ${errors.email ? "border-destructive" : ""}`}
                    data-ocid="checkout.email_input"
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <Label
                    htmlFor="checkout-address"
                    className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                  >
                    Shipping Address
                  </Label>
                  <Input
                    id="checkout-address"
                    type="text"
                    placeholder="123 Main St, New York, NY 10001"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, address: e.target.value }))
                    }
                    className={`rounded-sm h-11 ${errors.address ? "border-destructive" : ""}`}
                    data-ocid="checkout.address_input"
                  />
                  {errors.address && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <Button
                  type="submit"
                  disabled={
                    placeOrderMutation.isPending || cartItems.length === 0
                  }
                  className="w-full rounded-sm bg-foreground text-background hover:bg-foreground/90 h-12 text-sm font-medium"
                  data-ocid="checkout.submit_button"
                >
                  {placeOrderMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Place Order — {formatPrice(BigInt(subtotalCents))}
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  Your information is secure and encrypted.
                </p>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-wishlist-cream rounded-sm p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {enrichedItems.map((item) => (
                  <div
                    key={item.productId.toString()}
                    className="flex gap-3 items-center"
                  >
                    <div className="w-12 h-12 bg-background rounded-sm overflow-hidden flex-shrink-0">
                      <img
                        src={item.imageUrl}
                        alt={item.product?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium line-clamp-2">
                        {item.product?.name ?? "Product"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {Number(item.quantity)}
                      </p>
                    </div>
                    <p className="text-xs font-semibold flex-shrink-0">
                      {item.product
                        ? formatPrice(
                            BigInt(
                              Number(item.product.priceCents) *
                                Number(item.quantity),
                            ),
                          )
                        : "—"}
                    </p>
                  </div>
                ))}
              </div>

              <Separator className="mb-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(BigInt(subtotalCents))}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-muted-foreground">
                    {subtotalCents >= 7500 ? "Free" : "TBD"}
                  </span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(BigInt(subtotalCents))}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
