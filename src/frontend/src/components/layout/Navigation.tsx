import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

const NAV_LINKS = [
  { to: "/", label: "Home", ocid: "nav.home_link" },
  { to: "/shop", label: "Shop", ocid: "nav.shop_link" },
  { to: "/about", label: "About", ocid: "nav.about_link" },
  { to: "/contact", label: "Contact", ocid: "nav.contact_link" },
];

export function Navigation() {
  const location = useLocation();
  const { cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally watching pathname
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/97 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{ WebkitBackdropFilter: scrolled ? "blur(12px)" : undefined }}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 group">
            <span className="text-sm font-bold text-foreground uppercase select-none tracking-[0.22em] transition-opacity duration-200 group-hover:opacity-70">
              Terrence Tan Lee
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  data-ocid={link.ocid}
                  className={`nav-link text-xs tracking-[0.1em] uppercase font-medium transition-colors ${
                    location.pathname === link.to
                      ? "text-foreground active"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Cart + Mobile toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              data-ocid="nav.cart_button"
              className="relative p-2 text-foreground hover:text-muted-foreground transition-colors"
              aria-label={`Shopping cart (${cartCount} items)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-foreground text-background rounded-full border-0">
                  {cartCount > 9 ? "9+" : cartCount}
                </Badge>
              )}
            </Link>

            <button
              type="button"
              className="md:hidden p-2 text-foreground hover:text-muted-foreground transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-background border-b border-border md:hidden"
          >
            <nav className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid={link.ocid}
                  className={`text-base py-2 border-b border-border/50 transition-colors ${
                    location.pathname === link.to
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav spacer */}
      <div className="h-16" />
    </>
  );
}
