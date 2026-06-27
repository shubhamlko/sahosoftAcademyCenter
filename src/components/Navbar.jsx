import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Search, Menu, X, ChevronDown, BookOpen, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import coursesData from "../data/courses.json";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items: cartItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [userDropdown, setUserDropdown] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.length > 1) {
      const results = coursesData.filter(c => c.title.toLowerCase().includes(q.toLowerCase())).slice(0, 4);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-dark/90">
      <div className="page-wrap">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="text-[15px] font-semibold text-fg tracking-tight">
            SahoSoft
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {[
              ["Home", "/"],
              ["Courses", "/courses"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([label, path]) => (
              <Link key={path} to={path} className="nav-link px-3 py-1.5 rounded-md hover:bg-card-hover">
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block relative">
            <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-subtle pointer-events-none" />
            <input
              value={searchQuery}
              onChange={handleSearch}
              onBlur={() => setTimeout(() => setSearchResults([]), 200)}
              placeholder="Search courses"
              className="input w-52 pl-8 py-1.5 h-8 text-[13px]"
            />
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 mt-1 w-72 card shadow-card overflow-hidden py-1">
                {searchResults.map(c => (
                  <Link
                    key={c.id}
                    to={`/courses/${c.slug}`}
                    onClick={() => { setSearchResults([]); setSearchQuery(""); }}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-card-hover transition-colors"
                  >
                    <img src={c.thumbnail} alt="" className="w-10 h-7 object-cover rounded" />
                    <div className="min-w-0">
                      <p className="text-[13px] text-fg truncate">{c.title}</p>
                      <p className="text-2xs text-muted">₹{c.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-0.5">
            <Link to="/wishlist" className="icon-btn">
              <Heart size={18} strokeWidth={1.75} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[14px] h-[14px] px-0.5 bg-primary text-white text-[10px] font-medium rounded flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="icon-btn">
              <ShoppingCart size={18} strokeWidth={1.75} />
              {cartItems.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[14px] h-[14px] px-0.5 bg-primary text-white text-[10px] font-medium rounded flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative ml-1">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-md hover:bg-card-hover text-sm text-fg transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-card-hover border border-border flex items-center justify-center text-xs font-medium text-muted">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline max-w-[80px] truncate">{user.name?.split(" ")[0]}</span>
                  <ChevronDown size={14} className="text-subtle" />
                </button>
                {userDropdown && (
                  <div className="absolute right-0 top-full mt-1 w-44 card shadow-card py-1">
                    <Link to="/dashboard" onClick={() => setUserDropdown(false)} className="flex items-center gap-2 px-3 py-2 text-[13px] text-fg hover:bg-card-hover">
                      <BookOpen size={14} className="text-muted" /> My Learning
                    </Link>
                    <Link to="/dashboard" onClick={() => setUserDropdown(false)} className="flex items-center gap-2 px-3 py-2 text-[13px] text-fg hover:bg-card-hover">
                      <User size={14} className="text-muted" /> Profile
                    </Link>
                    <div className="border-t border-border my-1" />
                    <button
                      onClick={() => { logout(); setUserDropdown(false); navigate("/"); }}
                      className="flex items-center gap-2 px-3 py-2 text-[13px] text-muted hover:text-fg hover:bg-card-hover w-full text-left"
                    >
                      <LogOut size={14} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2 ml-2">
                <Link to="/login" className="btn-ghost text-[13px]">Log in</Link>
                <Link to="/register" className="btn-primary text-[13px] py-1.5">Sign up</Link>
              </div>
            )}

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden icon-btn ml-1" aria-label="Menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-3">
          <div className="relative">
            <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-subtle" />
            <input
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search courses"
              className="input pl-8"
            />
          </div>
          {["Home /", "Courses /courses", "About /about", "Contact /contact"].map(item => {
            const [name, path] = item.split(" ");
            return (
              <Link key={path} to={path} onClick={() => setMenuOpen(false)} className="block nav-link py-2">
                {name}
              </Link>
            );
          })}
          {!user && (
            <div className="flex gap-2 pt-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-secondary flex-1">Log in</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary flex-1">Sign up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
