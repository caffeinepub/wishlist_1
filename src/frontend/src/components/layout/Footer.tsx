import { Link } from "@tanstack/react-router";
import { Heart, Leaf } from "lucide-react";
import { SiInstagram, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="border-t border-border bg-background mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <span className="text-sm tracking-brand font-semibold uppercase block mb-4">
            Wishlist
          </span>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Curated fashion for the considered wardrobe. Each piece chosen for
            its quality, craftsmanship, and enduring style.
          </p>
          <div className="flex items-start gap-2 mt-4 max-w-xs">
            <Leaf className="w-3 h-3 text-muted-foreground/70 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground/80 leading-relaxed">
              1% of every purchase goes toward initiatives that help feed people
              in need.
            </p>
          </div>
          <div className="flex gap-4 mt-5">
            <a
              href="https://instagram.com/wishlistsg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @wishlistsg"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://x.com/wishlistsg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter @wishlistsg"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <SiX className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs tracking-wide uppercase text-muted-foreground mb-4 font-medium">
            Navigate
          </p>
          <ul className="flex flex-col gap-3">
            {[
              { to: "/", label: "Home" },
              { to: "/shop", label: "Shop" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <p className="text-xs tracking-wide uppercase text-muted-foreground mb-4 font-medium">
            Support
          </p>
          <ul className="flex flex-col gap-3">
            {["Shipping & Returns", "Size Guide", "FAQ", "Privacy Policy"].map(
              (item) => (
                <li key={item}>
                  <span className="text-sm text-muted-foreground cursor-default">
                    {item}
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} Wishlist. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            Built with <Heart className="w-3 h-3 fill-current" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
