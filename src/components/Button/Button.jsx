import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  return (
    <button
      type={type}
      className={`rt-button rt-button--${variant} ${className}`}
      onClick={onClick}
    >
      <span className="rt-button__text">{children}</span>
      <div className="rt-button__shimmer" />
    </button>
  );
};

export default Button;
