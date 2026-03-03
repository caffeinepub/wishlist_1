import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw, Shield, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { useGetProducts } from "../hooks/useQueries";

const BRAND_PILLARS = [
  {
    icon: Shield,
    title: "Uncompromising Quality",
    description:
      "Every product in our collection is vetted for craftsmanship, materials, and durability. We only sell what we would own ourselves.",
  },
  {
    icon: Truck,
    title: "Thoughtful Delivery",
    description:
      "Your order arrives in minimal, sustainable packaging — because how something arrives matters as much as what's inside.",
  },
  {
    icon: RotateCcw,
    title: "Effortless Returns",
    description:
      "30-day returns, no questions asked. We believe in the products we carry, and we stand behind every purchase.",
  },
];

function FadeInSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms, transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function HomePage() {
  const { data: products = [], isLoading } = useGetProducts();
  const featured = products.slice(0, 4);

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-wishlist-cream">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/uploads/952129590a0cb934971fb405b1ce688d-7.jpg"
            alt="Terrence Tan Lee collection"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-2xl"
          >
            <p className="text-xs tracking-brand uppercase text-muted-foreground mb-6">
              Curated Objects — 2026 Collection
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight text-foreground mb-4">
              Everything
              <br />
              <span className="inline-flex items-baseline gap-3 md:gap-4">
                <em
                  className="font-display text-[0.82em] font-normal leading-none"
                  style={{
                    fontStyle: "italic",
                    color: "oklch(var(--muted-foreground))",
                    letterSpacing: "0.01em",
                  }}
                >
                  you&rsquo;ve
                </em>
                <span>been wanting.</span>
              </span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mt-6 mb-10 leading-relaxed max-w-md">
              A carefully considered collection of objects worth owning.
              Designed to last. Chosen with intention.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 rounded-sm px-8 h-12 text-sm font-medium tracking-wide"
                data-ocid="home.shop_now_button"
              >
                <Link to="/shop">
                  Shop Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-foreground/30 hover:bg-foreground hover:text-background rounded-sm px-8 h-12 text-sm font-medium tracking-wide transition-colors"
                data-ocid="home.explore_button"
              >
                <Link to="/shop">Explore Collection</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </section>

      {/* ── Featured Products ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <FadeInSection>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-brand uppercase text-muted-foreground mb-2">
                Featured
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Selected Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInSection>

        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {["sk-home-1", "sk-home-2", "sk-home-3", "sk-home-4"].map((key) => (
              <div key={key} className="space-y-3">
                <Skeleton className="aspect-square rounded-sm" />
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product, i) => (
              <FadeInSection key={product.id.toString()} delay={i * 80}>
                <ProductCard
                  product={product}
                  index={i}
                  ocid={`shop.product_card.${i + 1}`}
                />
              </FadeInSection>
            ))}
          </div>
        )}

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/shop"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 justify-center"
          >
            View all products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Value Propositions ────────────────────────────── */}
      <section className="bg-wishlist-cream py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-xs tracking-brand uppercase text-muted-foreground mb-3">
                Why Terrence Tan Lee
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                The standard we hold ourselves to
              </h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {BRAND_PILLARS.map((pillar, i) => (
              <FadeInSection key={pillar.title} delay={i * 120}>
                <div className="text-center md:text-left">
                  <div className="inline-flex items-center justify-center w-10 h-10 border border-border rounded-sm mb-6">
                    <pillar.icon className="w-4 h-4 text-foreground" />
                  </div>
                  <h3 className="text-base font-semibold mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Banner CTA ────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-10 text-center">
        <FadeInSection>
          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-4">
            New arrivals weekly
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-8 text-balance">
            Objects worth{" "}
            <em
              className="font-display font-normal"
              style={{
                fontStyle: "italic",
                color: "oklch(var(--muted-foreground))",
              }}
            >
              keeping.
            </em>
          </h2>
          <Button
            asChild
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 rounded-sm px-10 h-12 text-sm font-medium tracking-wide"
          >
            <Link to="/shop">
              Shop the Collection
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </FadeInSection>
      </section>
    </main>
  );
}
