import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ShieldCheck, Building2 } from 'lucide-react';
import './Login.css';

const DEMO_ACCOUNTS = [
  { label: 'Hotel', email: 'purchase@grandhyatt.com', password: 'hotel123' },
  { label: 'College', email: 'admin@aurora.edu', password: 'school123' },
  { label: 'Hospital', email: 'stores@carehospitals.in', password: 'hospital123' },
  { label: 'Office', email: 'admin@techspace.in', password: 'office123' },
];

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please enter email and password.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    setLoading(false);
    if (result.success) navigate('/dashboard');
    else setError(result.message);
  };

  const fillDemo = (acc) => { setEmail(acc.email); setPassword(acc.password); setError(''); };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-left-content">
          <div className="login-brand">
            <div className="login-brand-logo">GM</div>
            <div>
              <div className="login-brand-name">Ganga Maxx</div>
              <div className="login-brand-sub">B2B Marketplace</div>
            </div>
          </div>
          <h1 className="login-headline">
            Bulk Cleaning Supplies<br />
            <span>Delivered to Your Door</span>
          </h1>
          <p className="login-tagline">
            One portal for Hotels, Hospitals, Schools & Offices to manage all their housekeeping supply orders — no more WhatsApp confusion.
          </p>
          <div className="login-features">
            {['500+ Products in Stock', 'GST Invoices Included', 'Bulk Pricing for Institutions', 'Same-Day Dispatch'].map(f => (
              <div key={f} className="login-feature">
                <ShieldCheck size={16} /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-card-header">
            <Building2 size={28} className="login-card-icon" />
            <h2>Buyer Login</h2>
            <p>Sign in to your institutional account</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="purchase@yourcompany.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="pass-wrap">
                <input className="form-input" type={showPass ? 'text' : 'password'}
                  placeholder="Enter password" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In to Portal'}
            </button>
          </form>

          <div className="demo-section">
            <div className="demo-label">Try a demo account</div>
            <div className="demo-btns">
              {DEMO_ACCOUNTS.map(acc => (
                <button key={acc.label} className="demo-btn" onClick={() => fillDemo(acc)}>
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
