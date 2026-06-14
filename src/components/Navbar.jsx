import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import logo from '../assets/logo-removebg-preview.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={logo} alt="iDisk Solutions Logo" className="logo-img" />
          <span>iDisk Solutions</span>
        </a>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#features" onClick={(e) => { e.preventDefault(); handleLinkClick('features'); }}>Serviços</a></li>
          <li><a href="#calculator" onClick={(e) => { e.preventDefault(); handleLinkClick('calculator'); }}>Orçamento</a></li>
          <li><a href="#security" onClick={(e) => { e.preventDefault(); handleLinkClick('security'); }}>Como Funciona</a></li>
          <li><a href="#faq" onClick={(e) => { e.preventDefault(); handleLinkClick('faq'); }}>FAQ</a></li>
        </ul>

        <div className="nav-actions">
          <button className="lang-selector">
            <Globe size={18} />
            <span>PT-BR</span>
          </button>
          <a href="#calculator" className="btn btn-secondary btn-nav-cta" onClick={(e) => { e.preventDefault(); handleLinkClick('calculator'); }}>
            Falar com Especialista
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-links">
          <li><a href="#features" onClick={(e) => { e.preventDefault(); handleLinkClick('features'); }}>Serviços</a></li>
          <li><a href="#calculator" onClick={(e) => { e.preventDefault(); handleLinkClick('calculator'); }}>Orçamento</a></li>
          <li><a href="#security" onClick={(e) => { e.preventDefault(); handleLinkClick('security'); }}>Como Funciona</a></li>
          <li><a href="#cases" onClick={(e) => { e.preventDefault(); handleLinkClick('cases'); }}>Clientes</a></li>
          <li><a href="#faq" onClick={(e) => { e.preventDefault(); handleLinkClick('faq'); }}>FAQ</a></li>
          <li className="mobile-menu-divider"></li>
          <li>
            <a href="#calculator" className="btn btn-primary" onClick={(e) => { e.preventDefault(); handleLinkClick('calculator'); }}>
              Falar com Especialista
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
