import React, { useState } from 'react';
import { X, ShoppingBag, Star, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../common/Button';

export const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '850px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="icon-btn" style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', zIndex: 10 }}>
          <X size={20} />
        </button>

        <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', minHeight: '380px', objectFit: 'cover' }} />

          <div style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge badge-gold" style={{ marginBottom: '0.8rem' }}>{product.category}</span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff', marginBottom: '0.4rem' }}>{product.title}</h3>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--accent-red)', marginBottom: '1rem' }}>
                ${product.price.toFixed(2)} USD
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {product.description}
              </p>

              {/* Features list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '2rem' }}>
                {product.features && product.features.map((f, i) => (
                  <div key={i} style={{ fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Check size={14} color="var(--accent-red)" /> {f}
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={() => { addToCart(product, quantity); onClose(); }}
              variant="primary"
              size="lg"
              icon={ShoppingBag}
              style={{ width: '100%' }}
            >
              ADD TO CART (${(product.price * quantity).toFixed(2)})
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
