import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import CourseCard from "../components/CourseCard";
import toast from "react-hot-toast";

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (course) => {
    addToCart(course);
    removeFromWishlist(course.id);
    toast.success("Moved to cart");
  };

  const handleRemove = (id) => {
    removeFromWishlist(id);
    toast("Removed from wishlist");
  };

  if (items.length === 0) {
    return (
      <div className="page-wrap py-20 text-center max-w-md mx-auto">
        <Heart className="mx-auto text-subtle mb-4" size={32} strokeWidth={1.25} />
        <h2 className="heading-page text-lg">No saved courses</h2>
        <p className="text-subtle mt-2">Save courses to compare or buy later.</p>
        <Link to="/courses" className="btn-primary mt-6 inline-flex">Browse courses</Link>
      </div>
    );
  }

  return (
    <div className="page-wrap py-10 sm:py-12">
      <header className="mb-8">
        <h1 className="heading-page">Saved</h1>
        <p className="text-subtle mt-1">{items.length} course{items.length !== 1 ? "s" : ""}</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {items.map(course => (
          <div key={course.id}>
            <CourseCard course={course} />
            <div className="flex gap-2 mt-2">
              <button type="button" onClick={() => handleMoveToCart(course)} className="btn-primary flex-1 text-[13px] py-1.5">
                <ShoppingCart size={14} strokeWidth={1.75} /> Add to cart
              </button>
              <button type="button" onClick={() => handleRemove(course.id)} className="btn-secondary px-3 py-1.5" aria-label="Remove">
                <Trash2 size={14} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
