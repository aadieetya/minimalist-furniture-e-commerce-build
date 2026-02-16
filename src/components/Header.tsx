import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";


interface HeaderProps {
  onCartClick: () => void;
  onLogoClick: () => void;
  currentView: string;
  onMenuSort?: (sortType: string) => void;
}

export function Header({ onCartClick, onLogoClick, currentView, onMenuSort }: HeaderProps) {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-2 transition-opacity hover:opacity-70"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900">
            <span className="text-sm font-bold text-white">M</span>
          </div>
          <span className="text-xl font-semibold tracking-tight text-stone-900">Möbel</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            { label: "Shop", sort: "default" },
            { label: "Living", sort: "living" },
            { label: "Bedroom", sort: "bedroom" },
            { label: "Office", sort: "office" },
          ].map((link) => (
            <button
              key={link.label}
              onClick={() => {
                if (onMenuSort) onMenuSort(link.sort);
                onLogoClick();
              }}
              className={`text-sm font-medium transition-colors hover:text-stone-900 ${
                link.label === "Shop" && currentView === "shop"
                  ? "text-stone-900"
                  : "text-stone-500"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onCartClick}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-stone-100"
          >
            <ShoppingBag className="h-5 w-5 text-stone-700" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-stone-100 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-stone-700" />
            ) : (
              <Menu className="h-5 w-5 text-stone-700" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          {[
            { label: "Shop", sort: "default" },
            { label: "Living", sort: "living" },
            { label: "Bedroom", sort: "bedroom" },
            { label: "Office", sort: "office" },
          ].map((link) => (
            <button
              key={link.label}
              onClick={() => {
                if (onMenuSort) onMenuSort(link.sort);
                onLogoClick();
                setMobileMenuOpen(false);
              }}
              className="block w-full py-2 text-left text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
