import React from 'react';
import Button from '../components/Button/Button';

const Home = () => {
  return (
    <div className="home-page">
      {/* Editorial Hero */}
      <section className="hero container section-padding">
        <span className="caption">Est. 1982</span>
        <h1 className="h1">The Alchemy of Red Tea.</h1>
        <p className="hero__description" style={{ maxWidth: '600px', margin: 'var(--spacing-md) 0 var(--spacing-lg)', fontSize: 'var(--text-lg)', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
          Born from the crimson soil of India, Ruby Tea is more than a beverage. It is a legacy of craftsmanship, delivered through every carefully curated leaf.
        </p>
        <div className="hero__actions" style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
          <Button variant="primary">Explore Catalog</Button>
          <Button variant="outline">Our Story</Button>
        </div>
      </section>

      {/* Brand Ethos */}
      <section className="ethos" style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--spacing-2xl) 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-xl)' }}>
          <div className="ethos-item">
            <span className="caption">Sourcing</span>
            <h2 className="h2" style={{ margin: 'var(--spacing-sm) 0' }}>Single Origin Perfection</h2>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
              We partner exclusively with independent estates that share our obsession with purity. No compromises, no shortcuts.
            </p>
          </div>
          <div className="ethos-item">
            <span className="caption">Processing</span>
            <h2 className="h2" style={{ margin: 'var(--spacing-sm) 0' }}>The Fire-Fired Legacy</h2>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
              Traditional methods meet modern precision. Our drying process preserves the intrinsic ruby hue and deep complexity.
            </p>
          </div>
          <div className="ethos-item">
            <span className="caption">Experience</span>
            <h2 className="h2" style={{ margin: 'var(--spacing-sm) 0' }}>Ritualized Elegance</h2>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
              Tea as an intermediate between the physical and the sublime. A sensory journey curated for the discerning palate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
