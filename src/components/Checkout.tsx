import { useState } from "react";
import { ArrowLeft, Lock, CreditCard, MapPin, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CheckoutForm } from "@/types";

interface CheckoutProps {
  onBack: () => void;
  onOrderPlaced: () => void;
}

export function Checkout({ onBack, onOrderPlaced }: CheckoutProps) {
  const { items, totalPrice } = useCart();
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [form, setForm] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep1 = () => {
    const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.zip.trim()) newErrors.zip = "ZIP code is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};
    if (!form.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
    else if (form.cardNumber.replace(/\s/g, "").length < 16) newErrors.cardNumber = "Invalid card number";
    if (!form.cardExpiry.trim()) newErrors.cardExpiry = "Expiry is required";
    if (!form.cardCvc.trim()) newErrors.cardCvc = "CVC is required";
    else if (form.cardCvc.length < 3) newErrors.cardCvc = "Invalid CVC";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handlePlaceOrder = () => {
    if (validateStep2()) {
      onOrderPlaced();
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) return v.substring(0, 2) + "/" + v.substring(2, 4);
    return v;
  };

  const inputClass = (field: keyof CheckoutForm) =>
    `w-full rounded-xl border ${
      errors[field] ? "border-red-300 bg-red-50/50" : "border-stone-200"
    } px-4 py-3 text-sm text-stone-900 placeholder-stone-400 outline-none transition-all focus:border-stone-400 focus:ring-2 focus:ring-stone-200`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Cart
      </button>

      <div className="grid gap-10 lg:grid-cols-5">
        {/* Form Section */}
        <div className="lg:col-span-3">
          <h1 className="mb-8 text-2xl font-bold text-stone-900">Checkout</h1>

          {/* Progress Steps */}
          <div className="mb-8 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                step >= 1 ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-400"
              }`}>
                1
              </div>
              <span className={`text-sm font-medium ${step >= 1 ? "text-stone-900" : "text-stone-400"}`}>
                Shipping
              </span>
            </div>
            <div className={`h-px flex-1 ${step >= 2 ? "bg-stone-900" : "bg-stone-200"}`} />
            <div className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                step >= 2 ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-400"
              }`}>
                2
              </div>
              <span className={`text-sm font-medium ${step >= 2 ? "text-stone-900" : "text-stone-400"}`}>
                Payment
              </span>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-stone-700">
                <User className="h-4 w-4" />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Personal Information</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">First Name</label>
                  <input
                    type="text"
                    placeholder="Karthik"
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    className={inputClass("firstName")}
                  />
                  {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">Last Name</label>
                  <input
                    type="text"
                    placeholder="Kumar"
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    className={inputClass("lastName")}
                  />
                  {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">Email</label>
                  <input
                    type="email"
                    placeholder="karthik@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClass("email")}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 999-999-9999"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className={inputClass("phone")}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-stone-700">
                <MapPin className="h-4 w-4" />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Shipping Address</h2>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-600">Street Address</label>
                <input
                  type="text"
                  placeholder="221 B Baker Street"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className={inputClass("address")}
                />
                {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">City</label>
                  <input
                    type="text"
                    placeholder="Marylebone"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    className={inputClass("city")}
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">State</label>
                  <input
                    type="text"
                    placeholder="London"
                    value={form.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    className={inputClass("state")}
                  />
                  {errors.state && <p className="mt-1 text-xs text-red-500">{errors.state}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">ZIP Code</label>
                  <input
                    type="text"
                    placeholder="100010"
                    value={form.zip}
                    onChange={(e) => updateField("zip", e.target.value)}
                    className={inputClass("zip")}
                  />
                  {errors.zip && <p className="mt-1 text-xs text-red-500">{errors.zip}</p>}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="mt-4 w-full rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white transition-colors hover:bg-stone-800"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-stone-700">
                <CreditCard className="h-4 w-4" />
                <h2 className="text-sm font-semibold uppercase tracking-wider">Payment Details</h2>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-gradient-to-br from-stone-800 to-stone-900 p-6 text-white">
                <div className="mb-6 flex justify-between">
                  <span className="text-xs font-medium uppercase tracking-widest text-stone-400">Credit Card</span>
                  <CreditCard className="h-6 w-6 text-stone-400" />
                </div>
                <p className="mb-4 font-mono text-lg tracking-widest">
                  {form.cardNumber || "•••• •••• •••• ••••"}
                </p>
                <div className="flex justify-between text-xs text-stone-400">
                  <span>{form.firstName || "CARDHOLDER"} {form.lastName || "NAME"}</span>
                  <span>{form.cardExpiry || "MM/YY"}</span>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-600">Card Number</label>
                <input
                  type="text"
                  placeholder="4242 4242 4242 4242"
                  value={form.cardNumber}
                  onChange={(e) => updateField("cardNumber", formatCardNumber(e.target.value))}
                  maxLength={19}
                  className={inputClass("cardNumber")}
                />
                {errors.cardNumber && <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={form.cardExpiry}
                    onChange={(e) => updateField("cardExpiry", formatExpiry(e.target.value))}
                    maxLength={5}
                    className={inputClass("cardExpiry")}
                  />
                  {errors.cardExpiry && <p className="mt-1 text-xs text-red-500">{errors.cardExpiry}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">CVC</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={form.cardCvc}
                    onChange={(e) => updateField("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                    maxLength={4}
                    className={inputClass("cardCvc")}
                  />
                  {errors.cardCvc && <p className="mt-1 text-xs text-red-500">{errors.cardCvc}</p>}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-xl border-2 border-stone-200 py-3.5 text-sm font-bold text-stone-700 transition-colors hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 py-3.5 text-sm font-bold text-white transition-colors hover:bg-stone-800"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Place Order — ₹{totalPrice.toLocaleString()}
                </button>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <Lock className="h-3 w-3" />
                Your payment information is encrypted and secure
              </p>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-stone-100 bg-stone-50/50 p-6">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-stone-700">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="flex items-center gap-3">
                  <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-stone-200">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-900 truncate">{item.product.name}</p>
                    <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-stone-900">
                    ₹{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-stone-200 pt-4">
              <div className="flex justify-between text-sm text-stone-500">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-stone-500">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-sm text-stone-500">
                <span>Tax (estimated)</span>
                <span>₹{Math.round(totalPrice * 0.08).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900">
                <span>Total</span>
                <span>₹{(totalPrice + Math.round(totalPrice * 0.08)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
