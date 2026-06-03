import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, Package, LayoutDashboard, ClipboardList, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { path: '/products', label: 'Products', icon: <Package size={16} /> },
    { path: '/orders', label: 'My Orders', icon: <ClipboardList size={16} /> },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
          <div className="brand-logo">GM</div>
          <div className="brand-text">
            <span className="brand-name">Ganga Maxx</span>
            <span className="brand-sub">B2B Marketplace</span>
          </div>
        </div>

        <ul className="navbar-links">
          {navItems.map(item => (
            <li key={item.path}>
              <button
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                {item.icon} {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="navbar-right">
          <button className="cart-btn" onClick={() => navigate('/cart')}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <div className="user-chip">
            <div className="user-avatar">{user?.name?.charAt(0)}</div>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-type">{user?.type}</span>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <button key={item.path} className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setMenuOpen(false); }}>
              {item.icon} {item.label}
            </button>
          ))}
          <button className="mobile-nav-link" onClick={() => { navigate('/cart'); setMenuOpen(false); }}>
            <ShoppingCart size={16} /> Cart {cartCount > 0 && `(${cartCount})`}
          </button>
          <button className="mobile-nav-link danger" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
