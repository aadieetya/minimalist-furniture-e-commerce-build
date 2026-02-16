import { useState } from "react";
import { ShoppingBag, Star, Heart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      className="group cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      <div className="relative mb-4 overflow-hidden rounded-2xl bg-stone-100 aspect-[4/5]">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-200 to-stone-300">
            <span className="text-4xl font-light text-stone-400">{product.name[0]}</span>
          </div>
        )}

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-stone-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        )}

        <button
          onClick={handleWishlist}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-stone-600"
            }`}
          />
        </button>

        <div className="absolute bottom-0 left-0 right-0 translate-y-full p-3 transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
              addedToCart
                ? "bg-green-600 text-white"
                : "bg-stone-900 text-white hover:bg-stone-800"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {addedToCart ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>

      <div className="space-y-1.5 px-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-stone-900 leading-snug">{product.name}</h3>
          <span className="text-sm font-bold text-stone-900 whitespace-nowrap">₹{product.price.toLocaleString()}</span>
        </div>
        <p className="text-xs text-stone-500">{product.category}</p>
        <div className="flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-stone-700">{product.rating}</span>
          <span className="text-xs text-stone-400">({product.reviews})</span>
        </div>
        <div className="flex gap-1 pt-1">
          {product.colors.slice(0, 4).map((color, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border border-stone-200"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
