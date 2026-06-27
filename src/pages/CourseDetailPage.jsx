import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Heart,
  ShoppingCart,
  Users,
} from "lucide-react";
import CourseCard from "../components/CourseCard";
import StarRating from "../components/StarRating";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import coursesData from "../data/courses.json";
import toast from "react-hot-toast";

export default function CourseDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, purchasedCourses } = useAuth();
  const { addToCart, isInCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [openSections, setOpenSections] = useState({ 0: true });

  const course = coursesData.find(c => c.slug === slug);

  if (!course) {
    return (
      <div className="page-wrap py-20 text-center">
        <h1 className="heading-page">Course not found</h1>
        <Link to="/courses" className="text-[13px] text-primary mt-3 inline-block hover:text-primary-hover">
          Browse courses
        </Link>
      </div>
    );
  }

  const isPurchased = purchasedCourses.some(c => c.id === course.id);
  const discount = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);
  const related = coursesData.filter(c => c.category === course.category && c.id !== course.id).slice(0, 3);

  const toggleSection = (idx) => {
    setOpenSections(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleAddToCart = () => {
    if (!isInCart(course.id)) {
      addToCart(course);
      toast.success("Added to cart");
    } else {
      toast("Already in cart");
    }
  };

  const handleBuyNow = () => {
    if (!isInCart(course.id)) addToCart(course);
    if (user) navigate("/checkout");
    else navigate("/login?redirect=/checkout");
  };

  const handleWishlist = () => {
    if (isInWishlist(course.id)) {
      removeFromWishlist(course.id);
      toast("Removed from wishlist");
    } else {
      addToWishlist(course);
      toast.success("Saved to wishlist");
    }
  };

  return (
    <div className="page-wrap py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 lg:gap-12">
        <div className="space-y-8 min-w-0">
          <img src={course.thumbnail} alt="" className="w-full aspect-video object-cover rounded-lg border border-border" />

          <header>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge-neutral">{course.category}</span>
              <span className="badge-neutral">{course.level}</span>
              {course.badge && <span className="badge-accent">{course.badge}</span>}
            </div>
            <h1 className="heading-page">{course.title}</h1>
            <p className="text-subtle mt-3">{course.description}</p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-[13px] text-muted">
              <StarRating rating={course.rating} showValue size={14} />
              <span>{course.reviewCount.toLocaleString()} reviews</span>
              <span className="flex items-center gap-1">
                <Users size={14} strokeWidth={1.5} />
                {course.students.toLocaleString()} students
              </span>
            </div>
          </header>

          <section className="card p-6">
            <h2 className="heading-section mb-4">What you&apos;ll learn</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.whatYouLearn.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-muted">
                  <Check size={14} strokeWidth={2} className="text-success shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-border">
              <h2 className="heading-section">Curriculum</h2>
              <p className="text-[13px] text-muted mt-0.5">{course.lessons} lessons · {course.duration}</p>
            </div>
            {course.curriculum.map((section, idx) => (
              <div key={idx} className="border-b border-border last:border-0">
                <button
                  type="button"
                  onClick={() => toggleSection(idx)}
                  className="w-full flex items-center justify-between px-6 py-3.5 text-left hover:bg-card-hover transition-colors"
                >
                  <span className="text-[13px] font-medium text-fg">{section.section}</span>
                  <span className="flex items-center gap-2 text-2xs text-muted">
                    {section.lessons.length} lessons
                    {openSections[idx] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </span>
                </button>
                {openSections[idx] && (
                  <ul className="px-6 pb-4 space-y-2">
                    {section.lessons.map((lesson, i) => (
                      <li key={i} className="text-[13px] text-muted pl-1">{lesson}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>

          <section className="card p-6">
            <h2 className="heading-section mb-3">Requirements</h2>
            <ul className="space-y-2">
              {course.requirements.map((req, i) => (
                <li key={i} className="text-[13px] text-muted">· {req}</li>
              ))}
            </ul>
          </section>

          <section className="card p-6">
            <h2 className="heading-section mb-4">Instructor</h2>
            <div className="flex gap-4">
              <img src={course.instructorAvatar} alt="" className="w-14 h-14 rounded-md object-cover" />
              <div>
                <h3 className="text-sm font-medium text-fg">{course.instructor}</h3>
                <p className="text-[13px] text-muted mt-1 leading-relaxed">{course.instructorBio}</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-[4.5rem] lg:self-start">
          <div className="card p-5 space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-fg tracking-tight">₹{course.price}</span>
              <span className="text-sm text-subtle line-through">₹{course.originalPrice}</span>
              <span className="badge-accent ml-auto">{discount}% off</span>
            </div>

            {isPurchased ? (
              <Link to="/dashboard" className="btn-primary w-full py-2.5">
                <BookOpen size={16} strokeWidth={1.75} />
                Go to learning
              </Link>
            ) : (
              <>
                <button type="button" onClick={handleAddToCart} className="btn-primary w-full py-2.5">
                  <ShoppingCart size={16} strokeWidth={1.75} />
                  {isInCart(course.id) ? "In cart" : "Add to cart"}
                </button>
                <button type="button" onClick={handleBuyNow} className="btn-secondary w-full py-2.5">
                  Buy now
                </button>
              </>
            )}

            <button type="button" onClick={handleWishlist} className="btn-ghost w-full text-[13px]">
              <Heart size={16} strokeWidth={1.75} className={isInWishlist(course.id) ? "fill-primary text-primary" : ""} />
              {isInWishlist(course.id) ? "Saved" : "Save for later"}
            </button>

            <ul className="pt-4 border-t border-border space-y-2 text-[13px] text-muted">
              <li className="flex items-center gap-2"><Clock size={14} strokeWidth={1.5} /> {course.duration} video</li>
              <li className="flex items-center gap-2"><BookOpen size={14} strokeWidth={1.5} /> {course.lessons} lessons</li>
              <li>Certificate on completion</li>
            </ul>
            <p className="text-2xs text-subtle text-center">30-day refund policy</p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="heading-section text-lg mb-6">Related courses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {related.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}
    </div>
  );
}
