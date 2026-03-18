import { createContext, useContext, useState, useCallback } from "react";
import { defaultBanners, defaultOffers, defaultProducts } from "../data/defaults";

const StoreContext = createContext(null);

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [banners,  setBannersState]  = useState(() => load("sz_banners",  defaultBanners));
  const [offers,   setOffersState]   = useState(() => load("sz_offers",   defaultOffers));
  const [products, setProductsState] = useState(() => load("sz_products", defaultProducts));
  const [cart,     setCartState]     = useState(() => load("sz_cart",     []));
  const [orders,   setOrdersState]   = useState(() => load("sz_orders",   []));
  const [messages, setMessagesState] = useState(() => load("sz_messages", []));
  const [toast,    setToast]         = useState(null);

  const persist = (key, setter) => (val) => {
    setter(val);
    localStorage.setItem(key, JSON.stringify(val));
  };

  const setBanners  = persist("sz_banners",  setBannersState);
  const setOffers   = persist("sz_offers",   setOffersState);
  const setProducts = persist("sz_products", setProductsState);
  const setCart     = persist("sz_cart",     setCartState);
  const setOrders   = persist("sz_orders",   setOrdersState);
  const setMessages = persist("sz_messages", setMessagesState);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      const updated = existing
        ? prev.map((c) => c.id === product.id ? { ...c, qty: c.qty + 1 } : c)
        : [...prev, { ...product, qty: 1 }];
      localStorage.setItem("sz_cart", JSON.stringify(updated));
      return updated;
    });
    showToast(`${product.name} added to cart!`);
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      localStorage.setItem("sz_cart", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const changeQty = useCallback((id, delta) => {
    setCart((prev) => {
      const updated = prev
        .map((c) => c.id === id ? { ...c, qty: c.qty + delta } : c)
        .filter((c) => c.qty > 0);
      localStorage.setItem("sz_cart", JSON.stringify(updated));
      return updated;
    });
  }, []);

  // placeOrder: saves order with customer info, clears cart
  const placeOrder = useCallback((customerInfo, cartItems, total) => {
    const newOrder = {
      id: Date.now(),
      orderId: `SZ-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: customerInfo,       // { name, phone, address }
      items: cartItems,
      total,
      status: "Pending",
      date: new Date().toISOString(),
    };
    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem("sz_orders", JSON.stringify(updated));
      return updated;
    });
    // clear cart
    setCart([]);
    localStorage.setItem("sz_cart", JSON.stringify([]));
    showToast("Order placed! Thank you for shopping at MAS National Enterprises 🎉");
    return newOrder.orderId;
  }, [showToast]);

  const updateOrderStatus = useCallback((id, status) => {
    setOrders((prev) => {
      const updated = prev.map((o) => o.id === id ? { ...o, status } : o);
      localStorage.setItem("sz_orders", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteOrder = useCallback((id) => {
    setOrders((prev) => {
      const updated = prev.filter((o) => o.id !== id);
      localStorage.setItem("sz_orders", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addMessage = useCallback((formData) => {
    const newMsg = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      message: formData.message,
      date: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => {
      const updated = [newMsg, ...prev];
      localStorage.setItem("sz_messages", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const markMessageRead = useCallback((id) => {
    setMessages((prev) => {
      const updated = prev.map((m) => m.id === id ? { ...m, read: true } : m);
      localStorage.setItem("sz_messages", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteMessage = useCallback((id) => {
    setMessages((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      localStorage.setItem("sz_messages", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return (
    <StoreContext.Provider value={{
      banners, setBanners,
      offers,  setOffers,
      products, setProducts,
      cart, addToCart, removeFromCart, changeQty,
      cartCount, cartTotal,
      orders, placeOrder, updateOrderStatus, deleteOrder,
      messages, addMessage, markMessageRead, deleteMessage,
      toast, showToast,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
