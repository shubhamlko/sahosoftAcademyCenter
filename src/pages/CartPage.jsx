import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discount = subtotal > 1000 ? Math.round(subtotal * 0.18) : 0;
  const total = subtotal - discount;

  const handleRemove = (id, title) => {
    removeFromCart(id);
    toast.success(`Removed “${title}”`);
  };

  const handleCheckout = () => {
    if (user) navigate("/checkout");
    else navigate("/login?redirect=/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="page-wrap py-20 text-center max-w-md mx-auto">
        <ShoppingCart className="mx-auto text-subtle mb-4" size={32} strokeWidth={1.25} />
        <h2 className="heading-page text-lg">Your cart is empty</h2>
        <p className="text-subtle mt-2">Add a course to continue to checkout.</p>
        <Link to="/courses" className="btn-primary mt-6 inline-flex">Browse courses</Link>
      </div>
    );
  }

  return (
    <div className="page-wrap py-10 sm:py-12">
      <h1 className="heading-page mb-8">Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-12">
        <div className="space-y-3">
          {items.map(item => (
            <div key={item.id} className="card p-4 flex gap-4">
              <img src={item.thumbnail} alt="" className="w-28 h-[4.5rem] object-cover rounded-md shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-fg line-clamp-2">{item.title}</h3>
                <p className="text-[13px] text-muted mt-0.5">{item.instructor}</p>
                <p className="text-sm font-medium text-fg mt-2">₹{item.price}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(item.id, item.title)}
                className="icon-btn self-start text-muted hover:text-fg"
                aria-label="Remove"
              >
                <Trash2 size={16} strokeWidth={1.75} />
              </button>
            </div>
          ))}
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-fg mt-2 transition-colors">
            <ArrowLeft size={14} /> Continue shopping
          </Link>
        </div>

        <aside className="card p-5 h-fit lg:sticky lg:top-[4.5rem]">
          <h2 className="text-sm font-medium text-fg mb-4">Summary</h2>
          <dl className="space-y-2 text-[13px]">
            <div className="flex justify-between text-muted">
              <dt>Subtotal ({items.length})</dt>
              <dd className="text-fg tabular-nums">₹{subtotal}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Discount (18%)</dt>
                <dd className="tabular-nums">−₹{discount}</dd>
              </div>
            )}
            <div className="flex justify-between pt-3 border-t border-border text-fg font-medium">
              <dt>Total</dt>
              <dd className="tabular-nums">₹{total}</dd>
            </div>
          </dl>
          <button type="button" onClick={handleCheckout} className="btn-primary w-full mt-5 py-2.5">
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
