import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem('gm_orders');
    return stored ? JSON.parse(stored) : [];
  });
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem('gm_orders', JSON.stringify(orders));
  }, [orders]);

  const showNotif = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty }];
    });
    showNotif(`${product.name} added to cart`);
  };

  const updateQty = (productId, qty) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.id === productId ? { ...i, qty } : i));
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const cartGST = cartTotal * 0.18;
  const cartGrand = cartTotal + cartGST;

  const placeOrder = (user, shippingNote = '') => {
    const order = {
      id: 'GM-' + uuidv4().slice(0, 8).toUpperCase(),
      buyerId: user.id,
      buyerName: user.name,
      buyerType: user.type,
      buyerGST: user.gst,
      items: [...cart],
      subtotal: cartTotal,
      gst: cartGST,
      total: cartGrand,
      shippingNote,
      status: 'Confirmed',
      placedAt: new Date().toISOString(),
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    showNotif(`Order ${order.id} placed successfully!`);
    return order;
  };

  const getMyOrders = (userId) => orders.filter(o => o.buyerId === userId);

  return (
    <CartContext.Provider value={{
      cart, addToCart, updateQty, removeFromCart, clearCart,
      cartCount, cartTotal, cartGST, cartGrand,
      placeOrder, getMyOrders, orders,
      notification
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
