import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const { purchaseCourses } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [form, setForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discount = subtotal > 1000 ? Math.round(subtotal * 0.18) : 0;
  const total = subtotal - discount;

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { cardName, cardNumber, expiry, cvv } = form;
    const digits = cardNumber.replace(/\s/g, "");

    if (!cardName.trim() || digits.length !== 16 || expiry.length < 5 || cvv.length !== 3) {
      toast.error("Please complete all payment fields");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      purchaseCourses(items);
      clearCart();
      setLoading(false);
      setShowSuccess(true);
      toast.success("Payment successful");
      setTimeout(() => navigate("/dashboard"), 2000);
    }, 1500);
  };

  if (items.length === 0 && !showSuccess) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="page-wrap py-10 sm:py-12">
      <h1 className="heading-page mb-8">Checkout</h1>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/80 p-4">
          <div className="card p-8 text-center max-w-sm w-full">
            <p className="text-sm font-medium text-fg">Payment complete</p>
            <p className="text-[13px] text-muted mt-2">Redirecting to your courses…</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-4xl">
        <section className="card p-6">
          <h2 className="heading-section mb-4">Order</h2>
          <ul className="space-y-3">
            {items.map(item => (
              <li key={item.id} className="flex justify-between gap-4 pb-3 border-b border-border last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-fg truncate">{item.title}</p>
                  <p className="text-2xs text-muted">{item.instructor}</p>
                </div>
                <span className="text-[13px] text-fg tabular-nums shrink-0">₹{item.price}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 pt-4 border-t border-border space-y-2 text-[13px]">
            <div className="flex justify-between text-muted">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">₹{subtotal}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Discount</dt>
                <dd className="tabular-nums">−₹{discount}</dd>
              </div>
            )}
            <div className="flex justify-between font-medium text-fg pt-2">
              <dt>Total</dt>
              <dd className="tabular-nums">₹{total}</dd>
            </div>
          </dl>
        </section>

        <form onSubmit={handleSubmit} className="card p-6">
          <h2 className="heading-section mb-1">Payment</h2>
          <p className="text-2xs text-subtle mb-5">Demo only — no real charges.</p>

          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="cardName">Name on card</label>
              <input id="cardName" value={form.cardName} onChange={e => setForm({ ...form, cardName: e.target.value })} className="input" />
            </div>
            <div>
              <label className="label" htmlFor="cardNumber">Card number</label>
              <input
                id="cardNumber"
                value={form.cardNumber}
                onChange={e => setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })}
                className="input font-mono text-[13px]"
                placeholder="0000 0000 0000 0000"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="expiry">Expiry</label>
                <input id="expiry" value={form.expiry} onChange={e => setForm({ ...form, expiry: formatExpiry(e.target.value) })} className="input font-mono" placeholder="MM/YY" />
              </div>
              <div>
                <label className="label" htmlFor="cvv">CVV</label>
                <input id="cvv" type="password" value={form.cvv} onChange={e => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })} className="input font-mono" />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-6 py-2.5">
            {loading ? "Processing…" : `Pay ₹${total}`}
          </button>
        </form>
      </div>
    </div>
  );
}
