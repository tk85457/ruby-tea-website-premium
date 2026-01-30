import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import { initializeTheme } from './utils/themeManager';
import './styles/global.css';

const App = () => {
  useEffect(() => {
    // Sync theme with system/local preference on load
    initializeTheme();
  }, []);

  return (
    <Router>
      <div className="app-wrapper">
        <Header />
        <main className="main-content" style={{ paddingTop: 'var(--header-height)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
