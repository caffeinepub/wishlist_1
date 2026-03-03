import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Product } from "../backend.d.ts";
import { ProductCard } from "../components/ProductCard";
import {
  useGetCategories,
  useGetProducts,
  useGetProductsByCategory,
} from "../hooks/useQueries";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => Number(a.priceCents) - Number(b.priceCents));
    case "price-desc":
      return copy.sort((a, b) => Number(b.priceCents) - Number(a.priceCents));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy;
  }
}

export function ShopPage() {
  const { data: allProducts = [], isLoading: productsLoading } =
    useGetProducts();
  const { data: categories = [], isLoading: catsLoading } = useGetCategories();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sort, setSort] = useState<SortOption>("featured");

  const { data: filtered = [], isLoading: filterLoading } =
    useGetProductsByCategory(activeCategory);

  const displayProducts = sortProducts(
    activeCategory === "All" ? allProducts : filtered,
    sort,
  );

  const isLoading = productsLoading || catsLoading || filterLoading;
  const allCategories = ["All", ...categories];

  // Reset to All when categories load
  useEffect(() => {
    if (categories.length > 0 && activeCategory !== "All") {
      // keep current selection
    }
  }, [categories, activeCategory]);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-brand uppercase text-muted-foreground mb-2">
            Collection
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            The Shop
          </h1>
        </motion.div>
      </section>

      {/* Filters bar */}
      <div className="border-y border-border bg-background sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex items-center justify-between gap-4 overflow-x-auto">
          {/* Category tabs */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {catsLoading ? (
              <div className="flex gap-2">
                {["sk-cat-1", "sk-cat-2", "sk-cat-3", "sk-cat-4"].map((key) => (
                  <Skeleton key={key} className="h-8 w-16 rounded-sm" />
                ))}
              </div>
            ) : (
              allCategories.map((cat, i) => (
                <button
                  type="button"
                  key={cat}
                  data-ocid={`shop.category_filter.tab.${i + 1}`}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                    activeCategory === cat
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {cat}
                </button>
              ))
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
            <Select
              value={sort}
              onValueChange={(v) => setSort(v as SortOption)}
            >
              <SelectTrigger className="h-8 text-xs border-0 bg-transparent shadow-none focus:ring-0 w-36 p-0 gap-1">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name-asc">Name A–Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section
        className="max-w-7xl mx-auto px-6 md:px-10 py-12"
        data-ocid="shop.product_grid"
      >
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              "sk-1",
              "sk-2",
              "sk-3",
              "sk-4",
              "sk-5",
              "sk-6",
              "sk-7",
              "sk-8",
            ].map((key) => (
              <div key={key} className="space-y-3">
                <Skeleton className="aspect-square rounded-sm" />
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        ) : displayProducts.length === 0 ? (
          <div className="py-24 text-center" data-ocid="shop.empty_state">
            <p className="text-muted-foreground text-sm">
              No products found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {displayProducts.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i}
                ocid={`shop.product_card.${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* Product count */}
        {!isLoading && displayProducts.length > 0 && (
          <p className="text-xs text-muted-foreground mt-10 text-center">
            Showing {displayProducts.length}{" "}
            {displayProducts.length === 1 ? "product" : "products"}
          </p>
        )}
      </section>
    </main>
  );
}
