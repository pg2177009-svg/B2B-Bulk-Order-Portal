import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, RotateCcw, Package } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const { getMyOrders, addToCart } = useCart();
  const navigate = useNavigate();
  const myOrders = getMyOrders(user.id);
  const [expanded, setExpanded] = useState(null);

  const toggle = (id) => setExpanded(prev => prev === id ? null : id);

  const reorder = (order) => {
    order.items.forEach(item => addToCart(item, item.qty));
    navigate('/cart');
  };

  if (myOrders.length === 0) {
    return (
      <div className="orders-empty">
        <div className="empty-box animate-fade-up">
          <Package size={64} className="empty-icon" />
          <h2>No orders yet</h2>
          <p>You haven't placed any bulk orders. Start shopping to see your order history here.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>Browse Products</button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header animate-fade-up">
        <h1>My Orders</h1>
        <p>{myOrders.length} order{myOrders.length !== 1 ? 's' : ''} placed</p>
      </div>

      <div className="orders-list animate-fade-up">
        {myOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-card-header" onClick={() => toggle(order.id)}>
              <div className="order-card-left">
                <div className="order-card-id">{order.id}</div>
                <div className="order-card-date">
                  {new Date(order.placedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div className="order-card-mid">
                <span className="badge badge-gray">{order.items.length} items</span>
              </div>
              <div className="order-card-right">
                <div className="order-card-amount">₹{order.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
                <span className="badge badge-green">{order.status}</span>
              </div>
              <button className="expand-btn">
                {expanded === order.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
            </div>

            {expanded === order.id && (
              <div className="order-card-body animate-fade-in">
                {/* Items */}
                <div className="order-items-table">
                  <div className="order-items-head">
                    <span>Product</span>
                    <span>Unit</span>
                    <span>Qty</span>
                    <span>Price</span>
                    <span>Total</span>
                  </div>
                  {order.items.map(item => (
                    <div key={item.id} className="order-item-row">
                      <span className="order-item-name">{item.name}</span>
                      <span>{item.unit}</span>
                      <span>{item.qty}</span>
                      <span>₹{item.price.toLocaleString('en-IN')}</span>
                      <span>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                {/* Invoice Summary */}
                <div className="order-invoice">
                  <div className="invoice-buyer">
                    <div className="inv-label">Bill To</div>
                    <div className="inv-name">{order.buyerName}</div>
                    <div className="inv-gst">GSTIN: {order.buyerGST}</div>
                    <div className="inv-type">{order.buyerType}</div>
                  </div>
                  <div className="invoice-totals">
                    <div className="inv-row"><span>Subtotal</span><span>₹{order.subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
                    <div className="inv-row"><span>GST @ 18%</span><span>₹{order.gst.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
                    <div className="inv-row inv-total"><span>Grand Total</span><span>₹{order.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
                  </div>
                </div>

                {order.shippingNote && (
                  <div className="order-note">📝 <strong>Note:</strong> {order.shippingNote}</div>
                )}

                <div className="order-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => reorder(order)}>
                    <RotateCcw size={14} /> Reorder
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
