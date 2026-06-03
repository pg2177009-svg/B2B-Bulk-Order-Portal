import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const Notification = () => {
  const { notification } = useCart();
  if (!notification) return null;
  return (
    <div style={{
      position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 999,
      background: notification.type === 'success' ? '#1a6b3c' : '#dc2626',
      color: 'white', padding: '0.85rem 1.25rem', borderRadius: '12px',
      display: 'flex', alignItems: 'center', gap: '0.6rem',
      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
      animation: 'slideIn 0.3s ease',
      fontWeight: 600, fontSize: '0.9rem', maxWidth: '320px',
    }}>
      {notification.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      {notification.msg}
    </div>
  );
};

export default Notification;
