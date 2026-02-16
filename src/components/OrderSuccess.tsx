import { useEffect, useState } from "react";
import { CheckCircle, Package, X } from "lucide-react";

interface OrderSuccessProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OrderSuccess({ isOpen, onClose }: OrderSuccessProps) {
  const [show, setShow] = useState(false);
  const orderNumber = `MBL-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShow(true), 50);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          show ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl transition-all duration-500 ${
          show ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-stone-100"
        >
          <X className="h-4 w-4 text-stone-500" />
        </button>

        <div className="px-8 pb-8 pt-10 text-center">
          {/* Animated Checkmark */}
          <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
            <div className={`absolute inset-0 rounded-full bg-green-100 transition-transform duration-700 ${show ? "scale-100" : "scale-0"}`} />
            <div className={`absolute inset-3 rounded-full bg-green-200/50 transition-transform duration-700 delay-100 ${show ? "scale-100" : "scale-0"}`} />
            <CheckCircle className={`relative h-12 w-12 text-green-600 transition-all duration-500 delay-300 ${show ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
          </div>

          <h2 className="mb-2 text-2xl font-bold text-stone-900">Order Placed Successfully!</h2>
          <p className="mb-6 text-sm text-stone-500">
            Thank you for your purchase. Your furniture will be delivered with care.
          </p>

          {/* Order Details */}
          <div className="mb-6 rounded-2xl bg-stone-50 p-5 text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-200">
                <Package className="h-5 w-5 text-stone-600" />
              </div>
              <div>
                <p className="text-xs text-stone-500">Order Number</p>
                <p className="text-sm font-bold text-stone-900 font-mono">{orderNumber}</p>
              </div>
            </div>
            <div className="space-y-2 border-t border-stone-200 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Estimated Delivery</span>
                <span className="font-medium text-stone-900">5-7 Business Days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>
          </div>

          <p className="mb-6 text-xs text-stone-400">
            A confirmation email has been sent to your email address with tracking details.
          </p>

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white transition-colors hover:bg-stone-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
