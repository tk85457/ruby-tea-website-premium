import React from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Header.css';

const Header = () => {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="/" className="site-header__logo">
          RUBY TEA
        </a>

        <nav className="site-header__nav">
          <ul className="nav-list">
            <li><a href="/" className="nav-link">Home</a></li>
            <li><a href="/products" className="nav-link">Catalog</a></li>
            <li><a href="/about" className="nav-link">History</a></li>
            <li><a href="/contact" className="nav-link">Contact</a></li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
