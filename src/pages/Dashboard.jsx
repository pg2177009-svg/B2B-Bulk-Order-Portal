import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Package, ShoppingCart, ClipboardList, TrendingUp, ArrowRight, Star } from 'lucide-react';
import { PACKAGES, PRODUCTS } from '../data/products';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const { addToCart, getMyOrders } = useCart();
  const navigate = useNavigate();
  const myOrders = getMyOrders(user.id);
  const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: 'Total Orders', value: myOrders.length, icon: <ClipboardList size={22} />, color: '#1a6b3c' },
    { label: 'Total Spent', value: `₹${totalSpent.toLocaleString('en-IN')}`, icon: <TrendingUp size={22} />, color: '#d97706' },
    { label: 'Products Available', value: PRODUCTS.length, icon: <Package size={22} />, color: '#0891b2' },
    { label: 'Active Cart', value: '', icon: <ShoppingCart size={22} />, color: '#7c3aed', isCart: true },
  ];

  return (
    <div className="dashboard">
      {/* Welcome Banner */}
      <div className="welcome-banner animate-fade-up">
        <div className="welcome-text">
          <div className="welcome-tag">Welcome back</div>
          <h1>Hello, <span>{user.name}</span> 👋</h1>
          <p>{user.type} · GST: {user.gst} · {user.address}</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/products')}>
          Browse Products <ArrowRight size={18} />
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid animate-fade-up">
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ '--stat-color': s.color }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-body">
              <div className="stat-value">{s.isCart ? <button className="btn btn-sm btn-primary" onClick={() => navigate('/cart')}>View Cart</button> : s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Cleaning Packages */}
      <div className="section animate-fade-up">
        <div className="section-header">
          <div>
            <h2>Cleaning Kit Packages</h2>
            <p>Ready-made bundles tailored for your institution type</p>
          </div>
        </div>
        <div className="packages-grid">
          {PACKAGES.map(pkg => (
            <div key={pkg.id} className="package-card">
              <div className="package-top" style={{ background: pkg.color }}>
                <span className="package-icon">{pkg.icon}</span>
                <span className="package-tag">{pkg.tag}</span>
              </div>
              <div className="package-body">
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <ul className="package-items">
                  {pkg.items.map(item => <li key={item}>✓ {item}</li>)}
                </ul>
                <div className="package-pricing">
                  <div>
                    <span className="package-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                    <span className="package-original">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="package-save">Save ₹{(pkg.originalPrice - pkg.price).toLocaleString('en-IN')}</span>
                </div>
                <button className="btn btn-primary w-full" onClick={() => { addToCart({ id: pkg.id, name: pkg.name, price: pkg.price, unit: '1 Kit', brand: 'Ganga Maxx' }, 1); }}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      {myOrders.length > 0 && (
        <div className="section animate-fade-up">
          <div className="section-header">
            <div><h2>Recent Orders</h2><p>Your latest purchase history</p></div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/orders')}>View All</button>
          </div>
          <div className="recent-orders">
            {myOrders.slice(0, 3).map(order => (
              <div key={order.id} className="recent-order-row">
                <div className="order-id-col">
                  <div className="order-id">{order.id}</div>
                  <div className="order-date">{new Date(order.placedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                </div>
                <div className="order-items-col">{order.items.length} item(s)</div>
                <div className="order-amount-col">₹{order.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
                <span className="badge badge-green">{order.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
