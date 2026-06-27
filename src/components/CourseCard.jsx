import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import toast from "react-hot-toast";

const badgeStyles = {
  Bestseller: "badge-neutral",
  Hot: "badge-accent",
  New: "badge-neutral",
};

export default function CourseCard({ course }) {
  const { addToCart, isInCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleCart = (e) => {
    e.preventDefault();
    if (!isInCart(course.id)) {
      addToCart(course);
      toast.success("Added to cart");
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (isInWishlist(course.id)) {
      removeFromWishlist(course.id);
      toast("Removed from wishlist");
    } else {
      addToWishlist(course);
      toast.success("Saved to wishlist");
    }
  };

  return (
    <Link to={`/courses/${course.slug}`} className="block group">
      <article className="card-interactive overflow-hidden h-full flex flex-col">
        <div className="relative aspect-[16/10] bg-card-hover overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          {course.badge && (
            <span className={`absolute top-2.5 left-2.5 ${badgeStyles[course.badge] || "badge-neutral"}`}>
              {course.badge}
            </span>
          )}
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isInWishlist(course.id) ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-dark/80 border border-border text-muted hover:text-fg transition-colors"
          >
            <Heart
              size={15}
              strokeWidth={1.75}
              className={isInWishlist(course.id) ? "fill-primary text-primary" : ""}
            />
          </button>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <p className="text-2xs text-subtle uppercase tracking-wide">{course.category}</p>
          <h3 className="text-[13px] font-medium text-fg mt-1 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-2xs text-muted mt-1">{course.instructor}</p>

          <div className="flex items-center gap-1.5 mt-2.5">
            <span className="text-xs font-medium text-fg">{course.rating}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  strokeWidth={1.5}
                  className={i < Math.floor(course.rating) ? "fill-zinc-500 text-zinc-500" : "text-zinc-700"}
                />
              ))}
            </div>
            <span className="text-2xs text-subtle">({course.reviewCount.toLocaleString()})</span>
          </div>

          <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-medium text-fg">₹{course.price}</span>
              <span className="text-2xs text-subtle line-through">₹{course.originalPrice}</span>
            </div>
            <button
              type="button"
              onClick={handleCart}
              className={
                isInCart(course.id)
                  ? "text-2xs font-medium text-success px-2 py-1"
                  : "btn-secondary text-2xs py-1 px-2.5"
              }
            >
              {isInCart(course.id) ? (
                "In cart"
              ) : (
                <>
                  <ShoppingCart size={12} strokeWidth={1.75} />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
