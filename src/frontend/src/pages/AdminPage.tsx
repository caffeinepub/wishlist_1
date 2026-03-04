import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Package,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useGetAllOrders,
  useGetProducts,
  useUpdateOrderStatus,
} from "../hooks/useQueries";
import { formatPrice } from "../utils/productImages";

const ADMIN_PASSWORD = "wishlist2024";
const STORAGE_KEY = "wishlist_admin_auth";
const ORDERS_PER_PAGE = 25;

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

type OrderStatus = (typeof ORDER_STATUSES)[number];

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Processing: "bg-blue-50 text-blue-700 border-blue-200",
  Shipped: "bg-purple-50 text-purple-700 border-purple-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-red-50 text-red-600 border-red-200",
};

function formatTimestamp(nanoseconds: bigint): string {
  const ms = Number(nanoseconds) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleDateString("en-SG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function parseAddressAndPhone(raw: string): { address: string; phone: string } {
  const lines = raw.split("\n");
  const phoneLine = lines.find((l) => l.startsWith("Phone: "));
  const phone = phoneLine ? phoneLine.replace("Phone: ", "") : "";
  const address = lines.filter((l) => !l.startsWith("Phone: ")).join("\n");
  return { address, phone };
}

// ── Login Gate ────────────────────────────────────────────

function LoginGate({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsChecking(true);
    setError("");

    // Brief delay for UX feedback
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        localStorage.setItem(STORAGE_KEY, "true");
        onAuthenticated();
      } else {
        setError("Incorrect password. Please try again.");
        setPassword("");
      }
      setIsChecking(false);
    }, 400);
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 border border-border rounded-sm mb-6">
            <ShoppingBag className="w-5 h-5 text-foreground" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Wishlist</h1>
          <p className="text-sm text-muted-foreground mt-1">Admin Dashboard</p>
        </div>

        {/* Login form */}
        <div className="border border-border rounded-sm p-8 bg-card">
          <h2 className="text-sm font-semibold uppercase tracking-wide mb-6">
            Sign In
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="admin-password"
                  className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className={`rounded-sm h-11 pr-10 ${error ? "border-destructive" : ""}`}
                    autoComplete="current-password"
                    data-ocid="admin.login_input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {error && (
                  <p
                    className="text-xs text-destructive mt-1.5"
                    data-ocid="admin.login_error_state"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isChecking || !password}
                className="w-full rounded-sm bg-foreground text-background hover:bg-foreground/90 h-11 text-sm font-medium"
                data-ocid="admin.login_button"
              >
                {isChecking ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Verifying...
                  </>
                ) : (
                  "Access Dashboard"
                )}
              </Button>
            </div>
          </form>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Wishlist Admin · Authorised access only
        </p>
      </motion.div>
    </div>
  );
}

// ── Orders Dashboard ──────────────────────────────────────

function OrdersDashboard({ onLogout }: { onLogout: () => void }) {
  const { data: orders = [], isLoading, isError } = useGetAllOrders();
  const { data: products = [] } = useGetProducts();
  const updateStatusMutation = useUpdateOrderStatus();
  const [currentPage, setCurrentPage] = useState(1);

  function getProductName(productId: bigint): string {
    const product = products.find((p) => p.id === productId);
    return product?.name ?? `Product #${productId.toString()}`;
  }

  async function handleStatusChange(orderId: bigint, status: string) {
    try {
      await updateStatusMutation.mutateAsync({ orderId, status });
      toast.success(`Order #${orderId.toString()} updated to ${status}`);
    } catch {
      toast.error("Failed to update order status");
    }
  }

  // Sort descending by id (newest first) — full list for count
  const sortedOrders = [...orders].sort((a, b) => Number(b.id - a.id));
  const totalOrders = sortedOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalOrders / ORDERS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * ORDERS_PER_PAGE;
  const pageEnd = pageStart + ORDERS_PER_PAGE;
  const pagedOrders = sortedOrders.slice(pageStart, pageEnd);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              <span className="text-sm font-semibold tracking-tight">
                Wishlist
              </span>
            </div>
            <div className="h-4 w-px bg-border" />
            <span className="text-sm text-muted-foreground">
              Orders Dashboard
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="rounded-sm border-border h-8 text-xs gap-1.5"
            data-ocid="admin.logout_button"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log Out
          </Button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        {/* Page title + summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs tracking-brand uppercase text-muted-foreground mb-1">
                Admin
              </p>
              <h1 className="text-3xl font-semibold tracking-tight">Orders</h1>
            </div>
            {!isLoading && (
              <div className="flex items-center gap-2 px-4 py-2 bg-wishlist-cream border border-border rounded-sm">
                <Package className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">{totalOrders}</span>
                <span className="text-sm text-muted-foreground">
                  {totalOrders === 1 ? "order" : "orders"} total
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="space-y-3" data-ocid="admin.orders_loading_state">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex gap-4 p-4 border border-border rounded-sm"
              >
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-28" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div
            className="py-16 text-center border border-border rounded-sm"
            data-ocid="admin.orders_error_state"
          >
            <p className="text-sm text-destructive">
              Failed to load orders. Please refresh to try again.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && totalOrders === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 text-center border border-border rounded-sm flex flex-col items-center gap-4"
            data-ocid="admin.orders_empty_state"
          >
            <div className="w-14 h-14 border border-border rounded-sm flex items-center justify-center">
              <Package className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium mb-1">No orders yet</p>
              <p className="text-xs text-muted-foreground">
                Orders will appear here once customers complete checkout.
              </p>
            </div>
          </motion.div>
        )}

        {/* Desktop table */}
        {!isLoading && !isError && totalOrders > 0 && (
          <>
            {/* Desktop view */}
            <div className="hidden lg:block" data-ocid="admin.orders_table">
              <div className="border border-border rounded-sm overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-wishlist-cream hover:bg-wishlist-cream">
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium w-20">
                        Order #
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium w-40">
                        Date
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
                        Customer
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium w-32">
                        Phone
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
                        Items
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium w-28 text-right">
                        Total
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium w-36">
                        Status
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pagedOrders.map((order, index) => {
                      const statusValue = (
                        ORDER_STATUSES.includes(order.status as OrderStatus)
                          ? order.status
                          : "Pending"
                      ) as OrderStatus;
                      const { address, phone } = parseAddressAndPhone(
                        order.shipping.address,
                      );
                      return (
                        <TableRow
                          key={order.id.toString()}
                          className="hover:bg-accent/30 transition-colors"
                          data-ocid={`admin.order.row.${index + 1}`}
                        >
                          {/* Order # */}
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            #{order.id.toString()}
                          </TableCell>

                          {/* Date */}
                          <TableCell className="text-xs text-muted-foreground">
                            {formatTimestamp(order.timestamp)}
                          </TableCell>

                          {/* Customer */}
                          <TableCell>
                            <div className="space-y-0.5">
                              <p className="text-sm font-medium leading-none">
                                {order.shipping.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {order.shipping.email}
                              </p>
                              <p className="text-xs text-muted-foreground line-clamp-1">
                                {address}
                              </p>
                            </div>
                          </TableCell>

                          {/* Phone */}
                          <TableCell>
                            {phone ? (
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                                <span className="text-xs text-foreground font-medium">
                                  {phone}
                                </span>
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground/50">
                                —
                              </span>
                            )}
                          </TableCell>

                          {/* Items */}
                          <TableCell>
                            <div className="space-y-1">
                              {order.items.map((item) => (
                                <div
                                  key={`${item.productId.toString()}-${item.size}`}
                                  className="text-xs text-foreground"
                                >
                                  <span className="font-medium">
                                    {getProductName(item.productId)}
                                  </span>
                                  <span className="text-muted-foreground">
                                    {" "}
                                    — Size {item.size}, Qty{" "}
                                    {Number(item.quantity)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </TableCell>

                          {/* Total */}
                          <TableCell className="text-right font-semibold text-sm">
                            {formatPrice(order.totalCents)}
                          </TableCell>

                          {/* Status */}
                          <TableCell>
                            <Select
                              value={statusValue}
                              onValueChange={(val) =>
                                handleStatusChange(order.id, val)
                              }
                            >
                              <SelectTrigger
                                className={`h-7 text-xs rounded-sm border px-2 min-w-[110px] ${STATUS_STYLES[statusValue]}`}
                                data-ocid={`admin.order_status_select.${index + 1}`}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {ORDER_STATUSES.map((s) => (
                                  <SelectItem
                                    key={s}
                                    value={s}
                                    className="text-xs"
                                  >
                                    {s}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Mobile cards view */}
            <div className="lg:hidden space-y-4">
              {pagedOrders.map((order, index) => {
                const statusValue = (
                  ORDER_STATUSES.includes(order.status as OrderStatus)
                    ? order.status
                    : "Pending"
                ) as OrderStatus;
                const { address, phone } = parseAddressAndPhone(
                  order.shipping.address,
                );
                return (
                  <motion.div
                    key={order.id.toString()}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="border border-border rounded-sm p-5 bg-card"
                    data-ocid={`admin.order.card.${index + 1}`}
                  >
                    {/* Card header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground font-mono">
                          Order #{order.id.toString()}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {formatTimestamp(order.timestamp)}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs rounded-sm ${STATUS_STYLES[statusValue]}`}
                      >
                        {statusValue}
                      </Badge>
                    </div>

                    {/* Customer */}
                    <div className="mb-4 pb-4 border-b border-border">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5">
                        Customer
                      </p>
                      <p className="text-sm font-medium">
                        {order.shipping.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.shipping.email}
                      </p>
                      <p className="text-xs text-muted-foreground">{address}</p>
                      {phone && (
                        <div className="flex items-center gap-1.5 mt-1">
                          <Phone className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-foreground font-medium">
                            {phone}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Items */}
                    <div className="mb-4 pb-4 border-b border-border">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1.5">
                        Items
                      </p>
                      <div className="space-y-1">
                        {order.items.map((item) => (
                          <p
                            key={`${item.productId.toString()}-${item.size}`}
                            className="text-xs"
                          >
                            <span className="font-medium">
                              {getProductName(item.productId)}
                            </span>
                            <span className="text-muted-foreground">
                              {" "}
                              — Size {item.size}, Qty {Number(item.quantity)}
                            </span>
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Total + Status */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Total
                        </p>
                        <p className="text-sm font-semibold">
                          {formatPrice(order.totalCents)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                          Update Status
                        </p>
                        <Select
                          value={statusValue}
                          onValueChange={(val) =>
                            handleStatusChange(order.id, val)
                          }
                        >
                          <SelectTrigger
                            className="h-8 text-xs rounded-sm border min-w-[120px]"
                            data-ocid={`admin.order_status_select.${index + 1}`}
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {ORDER_STATUSES.map((s) => (
                              <SelectItem key={s} value={s} className="text-xs">
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                className="mt-8 flex items-center justify-between gap-4 flex-wrap"
                data-ocid="admin.orders.pagination"
              >
                <p className="text-xs text-muted-foreground">
                  Showing {pageStart + 1}–{Math.min(pageEnd, totalOrders)} of{" "}
                  {totalOrders} orders
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage <= 1}
                    className="rounded-sm h-8 text-xs gap-1"
                    data-ocid="admin.orders.pagination_prev"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </Button>
                  <span className="text-xs text-muted-foreground px-2">
                    Page {safePage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={safePage >= totalPages}
                    className="rounded-sm h-8 text-xs gap-1"
                    data-ocid="admin.orders.pagination_next"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs text-muted-foreground text-center">
            Wishlist Admin · Orders Dashboard
          </p>
        </div>
      </footer>
    </div>
  );
}

// ── AdminPage (root) ──────────────────────────────────────

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEY) === "true";
  });

  function handleAuthenticated() {
    setIsAuthenticated(true);
  }

  function handleLogout() {
    localStorage.removeItem(STORAGE_KEY);
    setIsAuthenticated(false);
  }

  if (!isAuthenticated) {
    return <LoginGate onAuthenticated={handleAuthenticated} />;
  }

  return <OrdersDashboard onLogout={handleLogout} />;
}
