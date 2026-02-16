import { useState } from "react";
import { ArrowLeft, ShoppingBag, Star, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onCartClick: () => void;
}

export function ProductDetail({ product, onBack, onCartClick }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor);
    }
    onCartClick();
  };

  const colorNames: Record<string, string> = {
    "#2D2D2D": "Charcoal",
    "#8B7355": "Walnut",
    "#C4B5A0": "Sand",
    "#E8DDD3": "Cream",
    "#D4A574": "Natural Oak",
    "#8B6914": "Golden Oak",
    "#9CA3AF": "Slate Gray",
    "#6B7280": "Gray",
    "#FFFFFF": "White",
    "#5C4033": "Dark Walnut",
    "#F5F5DC": "Beige",
    "#4A6741": "Forest Green",
    "#8B4513": "Saddle Brown",
    "#FFD700": "Brass",
    "#C0C0C0": "Silver",
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </button>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-3xl bg-stone-100 aspect-square">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone-200 to-stone-300">
              <span className="text-8xl font-light text-stone-400">{product.name[0]}</span>
            </div>
          )}
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-stone-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
              {product.badge}
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-stone-400">{product.category}</p>
            <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-stone-200 text-stone-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-stone-700">{product.rating}</span>
            <span className="text-sm text-stone-400">({product.reviews} reviews)</span>
          </div>

          <p className="text-2xl font-bold text-stone-900">₹{product.price.toLocaleString()}</p>

          <p className="text-sm leading-relaxed text-stone-600">{product.description}</p>

          {/* Color Selection */}
          <div>
            <p className="mb-3 text-sm font-medium text-stone-700">
              Color: <span className="text-stone-500">{colorNames[selectedColor] || "Custom"}</span>
            </p>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`h-10 w-10 rounded-full border-2 transition-all ${
                    selectedColor === color
                      ? "border-stone-900 ring-2 ring-stone-900 ring-offset-2"
                      : "border-stone-200 hover:border-stone-400"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="mb-3 text-sm font-medium text-stone-700">Quantity</p>
            <div className="inline-flex items-center rounded-xl border border-stone-200">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-11 w-11 items-center justify-center text-stone-500 transition-colors hover:text-stone-900"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold text-stone-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-11 w-11 items-center justify-center text-stone-500 transition-colors hover:text-stone-900"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 py-3.5 text-sm font-bold transition-all ${
                addedToCart
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              {addedToCart ? "Added to Cart!" : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white transition-all hover:bg-stone-800"
            >
              Buy Now
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 border-t border-stone-100 pt-6">
            <div className="flex flex-col items-center gap-2 text-center">
              <Truck className="h-5 w-5 text-stone-400" />
              <span className="text-[11px] font-medium text-stone-500">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <RotateCcw className="h-5 w-5 text-stone-400" />
              <span className="text-[11px] font-medium text-stone-500">30-Day Returns</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Shield className="h-5 w-5 text-stone-400" />
              <span className="text-[11px] font-medium text-stone-500">5-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
