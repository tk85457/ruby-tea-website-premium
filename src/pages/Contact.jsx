import React from 'react';
import Button from '../components/Button/Button';

const Contact = () => {
  return (
    <div className="contact-page container section-padding" style={{ maxWidth: '800px' }}>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
        <span className="caption">Direct Connection</span>
        <h1 className="h1">Consult our Sommeliers.</h1>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--spacing-sm)' }}>Whether a wholesale inquiry or a personal preference, we are here to assist.</p>
      </div>

      <form className="contact-form" style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--spacing-xl)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
        <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
          <div className="field">
            <label className="caption" style={{ display: 'block', marginBottom: '8px' }}>Name</label>
            <input type="text" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'inherit', outline: 'none' }} />
          </div>
          <div className="field">
            <label className="caption" style={{ display: 'block', marginBottom: '8px' }}>Identity</label>
            <input type="email" placeholder="email@address.com" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'inherit', outline: 'none' }} />
          </div>
        </div>

        <div className="field" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <label className="caption" style={{ display: 'block', marginBottom: '8px' }}>Your Inquiry</label>
          <textarea rows="6" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'inherit', outline: 'none', resize: 'none' }}></textarea>
        </div>

        <Button variant="primary" style={{ width: '100%' }}>Transmit Inquiry</Button>
      </form>
    </div>
  );
};

export default Contact;
