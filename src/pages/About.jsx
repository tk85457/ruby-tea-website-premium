import React from 'react';

const About = () => {
  return (
    <div className="about-page container section-padding">
      <div className="layout-split" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-2xl)', alignItems: 'center' }}>
        <div className="about-content">
          <span className="caption">Our Origin</span>
          <h1 className="h1" style={{ margin: 'var(--spacing-sm) 0 var(--spacing-lg)' }}>A Century in every steep.</h1>
          <div className="editorial-text shadow-box" style={{ spaceY: 'var(--spacing-md)' }}>
            <p style={{ fontSize: 'var(--text-lg)', lineHeight: '1.8', color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
              The story of Ruby Tea began in the fog-drenched slopes of Assam, where our founder first identified the unique oxidative potential of the indigenous red-leaf cultivars.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--color-text-secondary)' }}>
              What started as a private reserve for noble families has evolved into a globally recognized standard for tea excellence. We maintain the original drying sheds, using hand-fed fires and seasonal humidity control to ensure that the profile remains unchanged from the first vintage in 1982.
            </p>
          </div>
        </div>
        <div className="about-visual" style={{ backgroundColor: 'var(--color-surface)', height: '600px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <span className="caption" style={{ opacity: 0.2 }}>Heritage Asset Display</span>
        </div>
      </div>
    </div>
  );
};

export default About;
