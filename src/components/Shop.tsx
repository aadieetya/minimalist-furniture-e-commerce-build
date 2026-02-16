import { useState, useMemo, useEffect } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { products, categories } from "@/data/products";
import { Product } from "@/types";
import { ProductCard } from "./ProductCard";


interface ShopProps {
  onViewDetails: (product: Product) => void;
  menuSort?: string;
}

export function Shop({ onViewDetails, menuSort }: ShopProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  const [showSort, setShowSort] = useState(false);

  // Animated hero text state
  // Animated hero text (typewriter effect for last word)
  const heroWords = ["Shop", "Living", "Bedroom", "Office"];
  const [heroIndex, setHeroIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (typing) {
      if (displayed.length < heroWords[heroIndex].length) {
        timeout = setTimeout(() => {
          setDisplayed(heroWords[heroIndex].slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(heroWords[heroIndex].slice(0, displayed.length - 1));
        }, 40);
      } else {
        setHeroIndex((prev) => (prev + 1) % heroWords.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, heroIndex, heroWords]);

  // Handle menuSort prop for category filtering
  useEffect(() => {
    if (menuSort === "default") {
      setSelectedCategory("All");
    } else if (menuSort === "living") {
      setSelectedCategory("Sofas");
    } else if (menuSort === "bedroom") {
      setSelectedCategory("Beds");
    } else if (menuSort === "office") {
      setSelectedCategory("Desks");
    }
  }, [menuSort]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
          Curated Furniture for{' '}
          <span
            className="inline-block border-r-2 border-stone-900 animate-pulse"
            style={{ minWidth: 110 }}
          >
            {displayed}
          </span>
        </h1>
        <p className="mx-auto max-w-xl text-base text-stone-500 sm:text-lg">
          Thoughtfully designed pieces that bring warmth, style, and comfort to every room in your home.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search furniture..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 outline-none transition-all focus:border-stone-400 focus:ring-2 focus:ring-stone-100"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-2 rounded-xl border border-stone-200 px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50"
            >
              <ArrowUpDown className="h-4 w-4" />
              Sort
              <SlidersHorizontal className="h-3.5 w-3.5 text-stone-400" />
            </button>
            {showSort && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowSort(false)} />
                <div className="absolute right-0 top-12 z-20 min-w-[180px] overflow-hidden rounded-xl border border-stone-100 bg-white shadow-lg">
                  {[
                    { value: "default" as const, label: "Default" },
                    { value: "price-asc" as const, label: "Price: Low to High" },
                    { value: "price-desc" as const, label: "Price: High to Low" },
                    { value: "rating" as const, label: "Top Rated" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSortBy(opt.value);
                        setShowSort(false);
                      }}
                      className={`block w-full px-4 py-2.5 text-left text-sm transition-colors ${
                        sortBy === opt.value
                          ? "bg-stone-900 text-white"
                          : "text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-stone-900 text-white shadow-md"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-6 text-sm text-stone-500">
        Showing <span className="font-semibold text-stone-700">{filteredProducts.length}</span> {filteredProducts.length === 1 ? "product" : "products"}
      </p>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onViewDetails={onViewDetails} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="mb-4 text-5xl">🪑</div>
          <h3 className="mb-2 text-lg font-semibold text-stone-900">No products found</h3>
          <p className="text-sm text-stone-500">Try adjusting your search or filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 border-t border-stone-100 pt-10 pb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 mb-3 sm:mb-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900">
              <span className="text-xs font-bold text-white">M</span>
            </div>
            <span className="text-lg font-semibold text-stone-900">Möbel</span>
          </div>
          <div className="text-xs text-stone-400 text-center sm:text-right">
            © 2026 Möbel. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}