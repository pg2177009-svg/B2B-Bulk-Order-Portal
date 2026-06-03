import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { user } = useAuth();
  const { cart, updateQty, removeFromCart, cartTotal, cartGST, cartGrand, placeOrder, clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingNote, setShippingNote] = useState('');
  const [ordered, setOrdered] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const order = placeOrder(user, shippingNote);
    setOrdered(order);
    setLoading(false);
  };

  if (ordered) {
    return (
      <div className="order-success">
        <div className="success-card animate-fade-up">
          <div className="success-icon"><CheckCircle2 size={56} /></div>
          <h2>Order Confirmed!</h2>
          <div className="success-order-id">{ordered.id}</div>
          <p>Your bulk order has been placed successfully. Our team will process it shortly.</p>
          <div className="success-details">
            <div className="success-row"><span>Items</span><span>{ordered.items.length}</span></div>
            <div className="success-row"><span>Subtotal</span><span>₹{ordered.subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
            <div className="success-row"><span>GST (18%)</span><span>₹{ordered.gst.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
            <div className="success-row total"><span>Total</span><span>₹{ordered.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
          </div>
          <div className="success-btns">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/orders')}>View My Orders</button>
            <button className="btn btn-secondary" onClick={() => navigate('/products')}>Continue Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-box animate-fade-up">
          <ShoppingBag size={64} className="empty-icon" />
          <h2>Your cart is empty</h2>
          <p>Browse our catalogue and add products to place a bulk order.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header animate-fade-up">
        <button className="btn btn-ghost btn-sm back-btn" onClick={() => navigate('/products')}>
          <ArrowLeft size={16} /> Continue Shopping
        </button>
        <h1>Your Cart <span>({cart.length} items)</span></h1>
      </div>

      <div className="cart-layout animate-fade-up">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-items-header">
            <span>Product</span>
            <span>Unit Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span></span>
          </div>
          {cart.map(item => (
            <div key={item.id} className="cart-item-row">
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-meta">{item.brand} · {item.unit}</div>
              </div>
              <div className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</div>
              <div className="cart-qty-control">
                <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={13} /></button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={13} /></button>
              </div>
              <div className="cart-item-total">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
              <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)} title="Remove">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <div className="cart-note-section">
            <label className="form-label">Delivery / Special Instructions (optional)</label>
            <textarea
              className="form-input cart-note-input"
              rows={3}
              placeholder="E.g. Deliver to Loading Bay B, contact Mr. Ravi on arrival..."
              value={shippingNote}
              onChange={e => setShippingNote(e.target.value)}
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="cart-summary-section">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="summary-buyer">
              <div className="summary-buyer-avatar">{user?.name?.charAt(0)}</div>
              <div>
                <div className="summary-buyer-name">{user?.name}</div>
                <div className="summary-buyer-gst">GST: {user?.gst}</div>
              </div>
            </div>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>₹{cartTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="summary-row">
                <span>GST (18%)</span>
                <span>₹{cartGST.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span className="free-tag">FREE</span>
              </div>
              <div className="summary-row total">
                <span>Grand Total</span>
                <span>₹{cartGrand.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
            <button
              className="btn btn-primary btn-lg w-full"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Bulk Order'}
            </button>
            <button className="btn btn-danger btn-sm w-full clear-btn" onClick={clearCart}>
              <Trash2 size={14} /> Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
