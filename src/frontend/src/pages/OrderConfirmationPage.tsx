import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useGetMyOrders } from "../hooks/useQueries";
import { formatPrice } from "../utils/productImages";

function cleanAddress(raw: string): string {
  return raw
    .split("\n")
    .filter((l) => !l.startsWith("Phone: "))
    .join(", ");
}

export function OrderConfirmationPage() {
  const { data: orders = [] } = useGetMyOrders();
  const latestOrder = orders[orders.length - 1];

  return (
    <main className="min-h-screen">
      <div className="max-w-2xl mx-auto px-6 md:px-10 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 border border-border rounded-full flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-foreground" />
            </div>
          </div>

          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-3">
            Order Confirmed
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Thank you.
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-10 max-w-md mx-auto">
            Your order has been received and is being prepared with care. You'll
            receive a confirmation email shortly.
          </p>

          {/* Order details */}
          {latestOrder && (
            <div className="bg-wishlist-cream rounded-sm p-6 text-left mb-10">
              <h2 className="text-sm font-semibold uppercase tracking-wide mb-4">
                Order Details
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order #</span>
                  <span className="font-medium">
                    {latestOrder.id.toString().padStart(5, "0")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ship to</span>
                  <span className="font-medium text-right max-w-[60%] break-words">
                    {latestOrder.shipping.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Address</span>
                  <span className="font-medium text-right max-w-[60%] break-words">
                    {cleanAddress(latestOrder.shipping.address)}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items</span>
                  <span>{latestOrder.items.length}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(latestOrder.totalCents)}</span>
                </div>

                <Separator />

                <div className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between text-sm gap-4">
                    <span className="text-muted-foreground">
                      Estimated Delivery
                    </span>
                    <span className="font-medium text-right">
                      14–18 days after order confirmation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              className="rounded-sm bg-foreground text-background hover:bg-foreground/90 h-11 text-sm font-medium"
            >
              <Link to="/shop">
                Continue Shopping
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-sm border-foreground/30 h-11 text-sm font-medium"
            >
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
