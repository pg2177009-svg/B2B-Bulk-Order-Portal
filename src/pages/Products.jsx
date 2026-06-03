import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Search, SlidersHorizontal, Plus, Minus, ShoppingCart } from 'lucide-react';
import './Products.css';

const Products = () => {
  const { addToCart, cart, updateQty } = useCart();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [qtyInputs, setQtyInputs] = useState({});

  const getCartQty = (id) => cart.find(i => i.id === id)?.qty || 0;
  const getInputQty = (id) => qtyInputs[id] ?? (getCartQty(id) || 1);

  const setInputQty = (id, val) => {
    const n = Math.max(1, parseInt(val) || 1);
    setQtyInputs(prev => ({ ...prev, [id]: n }));
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCategory, search, sortBy]);

  return (
    <div className="products-page">
      {/* Sidebar */}
      <aside className="products-sidebar">
        <div className="sidebar-header"><SlidersHorizontal size={16} /> Categories</div>
        <ul className="cat-list">
          {CATEGORIES.map(cat => {
            const count = cat.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat.id).length;
            return (
              <li key={cat.id}>
                <button
                  className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.icon} {cat.label}</span>
                  <span className="cat-count">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Main */}
      <main className="products-main">
        <div className="products-toolbar">
          <div className="search-wrap">
            <Search size={18} className="search-icon" />
            <input className="search-input" placeholder="Search products, brands..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="toolbar-right">
            <span className="results-count">{filtered.length} products</span>
            <select className="form-input sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">📦</div>
            <h3>No products found</h3>
            <p>Try a different search or category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map(product => {
              const inCart = getCartQty(product.id) > 0;
              const qty = getInputQty(product.id);
              return (
                <div key={product.id} className={`product-card ${inCart ? 'in-cart' : ''}`}>
                  {inCart && <div className="in-cart-badge"><ShoppingCart size={11} /> In Cart</div>}
                  <div className="product-header">
                    <div className="product-sku">{product.sku}</div>
                    <div className={`stock-badge ${product.stock < 20 ? 'low' : ''}`}>
                      {product.stock < 20 ? '⚠ Low Stock' : '✓ In Stock'}
                    </div>
                  </div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-brand">{product.brand}</div>
                  <div className="product-unit">📦 {product.unit}</div>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-footer">
                    <div className="product-price">
                      ₹{product.price.toLocaleString('en-IN')}
                      <span className="price-unit">/ {product.unit}</span>
                    </div>
                    {product.minQty > 1 && (
                      <div className="min-qty">Min order: {product.minQty}</div>
                    )}
                    <div className="product-actions">
                      <div className="qty-control">
                        <button onClick={() => setInputQty(product.id, qty - 1)}><Minus size={14} /></button>
                        <input type="number" value={qty} min={1}
                          onChange={e => setInputQty(product.id, e.target.value)} />
                        <button onClick={() => setInputQty(product.id, qty + 1)}><Plus size={14} /></button>
                      </div>
                      <button className="btn btn-primary btn-sm add-btn"
                        onClick={() => { addToCart(product, qty); }}>
                        {inCart ? 'Add More' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Products;
