import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("sahosoft_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("sahosoft_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (course) => {
    if (!items.find(i => i.id === course.id)) {
      setItems(prev => [...prev, course]);
    }
  };

  const removeFromCart = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const clearCart = () => setItems([]);
  const isInCart = (id) => items.some(i => i.id === id);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, isInCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
