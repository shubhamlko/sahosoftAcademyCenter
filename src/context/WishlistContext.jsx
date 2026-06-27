import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("sahosoft_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("sahosoft_wishlist", JSON.stringify(items));
  }, [items]);

  const addToWishlist = (course) => {
    if (!items.find(i => i.id === course.id)) {
      setItems(prev => [...prev, course]);
    }
  };

  const removeFromWishlist = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const isInWishlist = (id) => items.some(i => i.id === id);

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
