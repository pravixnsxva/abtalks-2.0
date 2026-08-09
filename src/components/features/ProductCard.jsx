import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../common/Button';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();

  return (
    <div className="glass-panel" style={{
      overflow: 'hidden',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      flexDirection: 'column',
      justify: 'space-between',
      background: 'var(--vanilla-light)',
      borderColor: 'var(--mocha-border)'
    }}>
      {/* Product Image */}
      <div style={{ position: 'relative', paddingTop: '80%', overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
        />
        {product.badge && (
          <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
            <span className="badge badge-waffle">{product.badge}</span>
          </div>
        )}
        <button
          onClick={() => onQuickView ? onQuickView(product) : null}
          className="icon-btn"
          style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(247,243,236,0.9)', borderColor: 'var(--mocha-border)', color: 'var(--mocha-dark)' }}
          title="Quick View"
        >
          <Eye size={16} />
        </button>
      </div>

      {/* Product Content */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#D3A588', marginBottom: '0.4rem' }}>
            <Star size={14} fill="#D3A588" />
            <span style={{ fontWeight: 800, color: 'var(--mocha-dark)' }}>{product.rating}</span>
            <span style={{ color: 'var(--mocha-muted)' }}>({product.reviewsCount} reviews)</span>
          </div>
          <Link to={`/shop/${product.id}`} style={{ color: 'var(--mocha-dark)', textDecoration: 'none' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.4rem' }}>{product.title}</h3>
          </Link>
          <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--berry-bliss)', marginBottom: '1rem' }}>
            ${product.price.toFixed(2)} USD
          </div>
        </div>

        <Button
          onClick={() => addToCart(product, 1)}
          variant="primary"
          size="md"
          icon={ShoppingBag}
          style={{ width: '100%' }}
        >
          ADD TO CART
        </Button>
      </div>
    </div>
  );
};
