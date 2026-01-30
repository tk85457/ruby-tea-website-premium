import React from 'react';
import Button from '../components/Button/Button';

const PRODUCTS = [
  { id: 1, name: 'Classic Ruby Original', price: '₹1,299', weight: '250g', note: 'Signature Blend' },
  { id: 2, name: 'Velvet Masala Infusion', price: '₹1,450', weight: '200g', note: 'Spiced Heritage' },
  { id: 3, name: 'Imperial Green Ruby', price: '₹1,800', weight: '150g', note: 'Limited Harvest' },
  { id: 4, name: 'Aromatic Elaichi Reserve', price: '₹1,350', weight: '200g', note: 'Botanical Note' },
];

const Products = () => {
  return (
    <div className="products-page container section-padding">
      <div className="page-header" style={{ marginBottom: 'var(--spacing-xl)' }}>
        <span className="caption">The Collection</span>
        <h1 className="h1">Curated Selections.</h1>
      </div>

      <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
        {PRODUCTS.map(product => (
          <div key={product.id} className="product-card" style={{ transition: 'var(--transition-smooth)' }}>
            <div className="product-card__image-placeholder" style={{
              backgroundColor: 'var(--color-surface)',
              aspectRatio: '4/5',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <span className="caption" style={{ opacity: 0.2 }}>Product Visual coming soon</span>
            </div>
            <div className="product-card__info">
              <span className="caption" style={{ fontSize: '0.65rem' }}>{product.note}</span>
              <h3 className="h2" style={{ fontSize: 'var(--text-lg)', margin: '4px 0 var(--spacing-sm)' }}>{product.name}</h3>
              <div className="product-card__meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 800 }}>{product.price}</span>
                <span className="caption">{product.weight}</span>
              </div>
              <Button variant="outline" className="full-width" style={{ marginTop: 'var(--spacing-md)', width: '100%' }}>Add to Collection</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
