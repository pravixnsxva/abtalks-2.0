import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, Check, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/features/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--berry-bliss)', fontWeight: 800, fontSize: '0.85rem', marginBottom: '2rem', textTransform: 'uppercase' }}>
            <ArrowLeft size={16} /> BACK TO STORE
          </Link>

          {/* Product Gallery & Details Grid */}
          <div className="split-screen" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
            <div className="glass-panel-glow" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', padding: '1rem', background: 'var(--vanilla-card)' }}>
              <img src={product.image} alt={product.title} style={{ width: '100%', height: '480px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
            </div>

            <div>
              <span className="badge badge-waffle" style={{ marginBottom: '1rem' }}>{product.badge || product.category}</span>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--mocha-dark)', marginBottom: '0.8rem', lineHeight: 1.1 }}>
                {product.title}
              </h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#D3A588', marginBottom: '1.5rem' }}>
                <Star size={18} fill="#D3A588" />
                <span style={{ fontWeight: 800, color: 'var(--mocha-dark)' }}>{product.rating}</span>
                <span style={{ color: 'var(--mocha-muted)' }}>({product.reviewsCount} customer reviews)</span>
              </div>

              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '1.5rem' }}>
                ${product.price.toFixed(2)} USD
              </div>

              <p style={{ fontSize: '1.08rem', color: 'var(--mocha-text)', lineHeight: 1.7, marginBottom: '2rem' }}>
                {product.description}
              </p>

              {/* Product Specifications */}
              <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', background: 'var(--vanilla-light)' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--mocha-dark)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                  HIGHLIGHTS & SPECS
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {product.features.map((feat, idx) => (
                    <div key={idx} style={{ fontSize: '0.9rem', color: 'var(--mocha-text)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Check size={16} color="var(--berry-bliss)" /> {feat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--vanilla-card)', borderRadius: 'var(--radius-full)', border: '1px solid var(--mocha-border)', padding: '0.4rem 0.8rem' }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ background: 'transparent', border: 'none', color: 'var(--mocha-dark)', fontSize: '1.2rem', padding: '0 0.8rem', cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 800, color: 'var(--mocha-dark)', padding: '0 0.6rem' }}>{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ background: 'transparent', border: 'none', color: 'var(--mocha-dark)', fontSize: '1.2rem', padding: '0 0.8rem', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>

                <Button
                  onClick={() => addToCart(product, quantity)}
                  variant="primary"
                  size="lg"
                  icon={ShoppingBag}
                  style={{ flex: 1 }}
                >
                  ADD TO CART (${(product.price * quantity).toFixed(2)})
                </Button>
              </div>

              {/* Shipping & Security badges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', borderTop: '1px solid var(--mocha-border)', paddingTop: '1.5rem', textAlign: 'center' }}>
                <div>
                  <Truck size={20} color="var(--berry-bliss)" style={{ margin: '0 auto 0.4rem auto' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>GLOBAL SHIPPING</div>
                </div>
                <div>
                  <ShieldCheck size={20} color="var(--berry-bliss)" style={{ margin: '0 auto 0.4rem auto' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>100% SECURE</div>
                </div>
                <div>
                  <RotateCcw size={20} color="var(--berry-bliss)" style={{ margin: '0 auto 0.4rem auto' }} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--mocha-dark)' }}>EASY RETURNS</div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--mocha-dark)' }}>
              YOU MAY ALSO LIKE
            </h3>
            <div className="grid-3">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
