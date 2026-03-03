import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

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

const VALUES = [
  {
    number: "01",
    title: "Considered Curation",
    body: "We spend months vetting each product before it ever joins the collection. Every piece must earn its place.",
  },
  {
    number: "02",
    title: "Enduring Quality",
    body: "We reject the disposable. Every product we carry is built to last — made from materials that age gracefully.",
  },
  {
    number: "03",
    title: "Honest Pricing",
    body: "We believe quality shouldn't require inaccessible prices. We work directly with makers to offer fair value.",
  },
];

export function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-4">
            Our Story
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-8">
            We started with a{" "}
            <em
              className="font-display font-normal"
              style={{
                fontStyle: "italic",
                color: "oklch(var(--muted-foreground))",
              }}
            >
              list.
            </em>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            A collection of fashion pieces we actually wanted to own. Clothing
            with intention. Pieces that outlast trends and earn a permanent
            place in your wardrobe. Terrence Tan Lee is that vision, made
            accessible.
          </p>
        </motion.div>
      </section>

      {/* Studio image */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mb-24">
        <FadeInSection>
          <div className="relative rounded-sm overflow-hidden aspect-[16/9] bg-wishlist-cream">
            <img
              src="/assets/uploads/14a7c72f2bc24e76a21bc92215ddb3ca-2.jpg"
              alt="Terrence Tan Lee"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
          </div>
        </FadeInSection>
      </section>

      {/* Brand story */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <FadeInSection>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              Not more things.
              <br />
              <em
                className="font-display font-normal"
                style={{
                  fontStyle: "italic",
                  color: "oklch(var(--muted-foreground))",
                }}
              >
                Better
              </em>{" "}
              things.
            </h2>
          </FadeInSection>
          <FadeInSection delay={100}>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Terrence Tan Lee was founded on a simple belief: you don't need
                more clothes — you need fewer, better ones. In a world flooded
                with fast fashion, we've made the hard decisions so you don't
                have to.
              </p>
              <p>
                Our team spends countless hours sourcing fabrics, testing
                silhouettes, and vetting every design before anything earns a
                place in our collection. We believe in clothing that earns its
                keep — pieces you'll reach for every day and still appreciate
                years from now.
              </p>
              <p>
                Every category we enter, we commit to deeply. We'd rather carry
                three exceptional shirts than thirty mediocre ones. Our
                collection is intentionally small, intentionally curated, and
                always evolving.
              </p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Values */}
      <section className="bg-wishlist-cream py-24 mb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeInSection>
            <p className="text-xs tracking-brand uppercase text-muted-foreground mb-12">
              Our Values
            </p>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {VALUES.map((v, i) => (
              <FadeInSection key={v.number} delay={i * 100}>
                <div>
                  <span className="text-xs text-muted-foreground font-medium mb-4 block">
                    {v.number}
                  </span>
                  <h3 className="text-base font-semibold mb-3">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {v.body}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 text-center">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Ready to shop with intention?
          </h2>
          <Button
            asChild
            size="lg"
            className="rounded-sm bg-foreground text-background hover:bg-foreground/90 h-12 px-10 text-sm font-medium"
          >
            <Link to="/shop">
              Explore the Collection
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </FadeInSection>
      </section>
    </main>
  );
}
