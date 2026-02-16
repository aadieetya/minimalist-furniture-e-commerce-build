import { useState, useCallback } from "react";
import { CartProvider, useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { Header } from "@/components/Header";
import { Shop } from "@/components/Shop";
import { ProductDetail } from "@/components/ProductDetail";
import { CartDrawer } from "@/components/CartDrawer";
import { Checkout } from "@/components/Checkout";
import { OrderSuccess } from "@/components/OrderSuccess";


type View = "shop" | "product-detail" | "checkout";

function AppContent() {
  const [view, setView] = useState<View>("shop");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [menuSort, setMenuSort] = useState<string>("default");
  const { clearCart } = useCart();

  const handleViewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackToShop = useCallback(() => {
    setView("shop");
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCartClick = useCallback(() => {
    setCartOpen(true);
  }, []);

  const handleCheckout = useCallback(() => {
    setCartOpen(false);
    setView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOrderPlaced = useCallback(() => {
    setOrderSuccess(true);
  }, []);

  const handleOrderSuccessClose = useCallback(() => {
    setOrderSuccess(false);
    clearCart();
    setView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [clearCart]);

  const handleMenuSort = useCallback((sortType: string) => {
    setMenuSort(sortType);
    setView("shop");
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header
        onCartClick={handleCartClick}
        onLogoClick={handleBackToShop}
        currentView={view}
        onMenuSort={handleMenuSort}
      />

      <main>
        {view === "shop" && <Shop onViewDetails={handleViewProduct} menuSort={menuSort} />}
        {view === "product-detail" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToShop}
            onCartClick={handleCartClick}
          />
        )}
        {view === "checkout" && (
          <Checkout
            onBack={() => {
              setCartOpen(true);
              setView("shop");
            }}
            onOrderPlaced={handleOrderPlaced}
          />
        )}
      </main>

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <OrderSuccess isOpen={orderSuccess} onClose={handleOrderSuccessClose} />
    </div>
  );
}

export function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
