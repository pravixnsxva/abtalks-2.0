import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../common/Button';

export const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 2800);
  };

  return (
    <>
      <div className="drawer-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--mocha-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontSize: '1.1rem', color: 'var(--mocha-dark)' }}>
            <ShoppingBag size={20} color="var(--berry-bliss)" />
            YOUR SHOPPING CART
          </div>
          <button onClick={() => setIsCartOpen(false)} className="icon-btn" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Cart Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {checkoutSuccess ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <CheckCircle size={60} color="var(--berry-bliss)" style={{ margin: '0 auto 1.5rem auto' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.8rem', color: 'var(--mocha-dark)' }}>ORDER PLACED!</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--mocha-text)' }}>
                Thank you for joining the conversation. Your #ABtalks merchandise is on its way.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--mocha-muted)' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.4 }} />
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--mocha-dark)', marginBottom: '0.5rem' }}>Your cart is empty</div>
              <p style={{ fontSize: '0.9rem' }}>Explore the official card game and signature apparel in our shop.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'var(--vanilla-card)',
                    border: '1px solid var(--mocha-border)',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <img src={item.image} alt={item.title} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--mocha-dark)', marginBottom: '0.2rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--berry-bliss)', fontWeight: 800, marginBottom: '0.6rem' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    {/* Quantity controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', background: 'var(--vanilla-light)', borderRadius: '4px', border: '1px solid var(--mocha-border)' }}>
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--mocha-dark)', padding: '0.2rem 0.5rem', cursor: 'pointer' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, padding: '0 0.4rem', color: 'var(--mocha-dark)' }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          style={{ background: 'transparent', border: 'none', color: 'var(--mocha-dark)', padding: '0.2rem 0.5rem', cursor: 'pointer' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--mocha-muted)', cursor: 'pointer' }}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {cartItems.length > 0 && !checkoutSuccess && (
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid var(--mocha-border)',
            background: 'var(--vanilla-card)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 900, color: 'var(--mocha-dark)' }}>
              <span>SUBTOTAL</span>
              <span style={{ color: 'var(--berry-bliss)' }}>${subtotal.toFixed(2)}</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--mocha-muted)', marginBottom: '1.2rem' }}>
              Taxes and international shipping calculated at checkout.
            </p>
            <Button
              onClick={handleCheckout}
              variant="primary"
              size="lg"
              className="w-full"
              style={{ width: '100%' }}
            >
              PROCEED TO CHECKOUT (${subtotal.toFixed(2)})
            </Button>
          </div>
        )}
      </div>
    </>
  );
};
