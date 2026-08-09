import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/features/ProductCard';
import { QuickViewModal } from '../components/modals/QuickViewModal';
import { SectionHeading } from '../components/common/SectionHeading';

export const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const categories = ["ALL", "Games", "Limited", "Merchandise", "Apparel"];

  const filteredProducts = activeCategory === 'ALL'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div style={{ paddingTop: '7rem' }}>
      <section className="section">
        <div className="container">
          <SectionHeading
            badge="OFFICIAL STORE"
            badgeVariant="waffle"
            title="#ABTALKS STORE & MERCHANDISE"
            subtitle="Take the conversations home with our official card game collection, luxury ceramic mugs, and heavyweight apparel."
          />

          {/* Category Filter Chips */}
          <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '3rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.66rem 1.4rem',
                  borderRadius: 'var(--radius-full)',
                  background: activeCategory === cat ? 'var(--berry-bliss)' : 'var(--vanilla-light)',
                  color: activeCategory === cat ? '#fff' : 'var(--mocha-dark)',
                  border: activeCategory === cat ? '1px solid var(--berry-bliss)' : '1px solid var(--mocha-border)',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid-3">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};
