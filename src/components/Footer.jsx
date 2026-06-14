import React, { useState } from 'react';
import { Send } from 'lucide-react';
import logo from '../assets/logo-removebg-preview.png';

const GithubIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const TwitterIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ size = 20, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <a href="#" className="footer-logo">
            <img src={logo} alt="iDisk Solutions Logo" className="logo-img" />
            <span>iDisk Solutions</span>
          </a>
          <p>
            Criando automações inteligentes, robôs RPA integrados e agentes de inteligência artificial generativa para potencializar os resultados operacionais do seu negócio.
          </p>
          <div className="footer-socials">
            <a href="https://github.com" className="social-icon" aria-label="GitHub"><GithubIcon size={18} /></a>
            <a href="https://twitter.com" className="social-icon" aria-label="Twitter"><TwitterIcon size={18} /></a>
            <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Soluções</h4>
          <ul className="footer-links">
            <li><a href="#features">Robôs RPA</a></li>
            <li><a href="#features">Agentes de IA</a></li>
            <li><a href="#features">Landing Pages & Apps</a></li>
            <li><a href="#calculator">Simular Orçamento</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Estúdio</h4>
          <ul className="footer-links">
            <li><a href="#security">Nossa Pipeline</a></li>
            <li><a href="#features">Cases de Sucesso</a></li>
            <li><a href="#pricing">Planos & Condições</a></li>
            <li><a href="#faq">Central de Ajuda</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Newsletter</h4>
          <p style={{ fontSize: '0.85rem', marginBottom: '16px' }}>
            Fique por dentro das novidades em inteligência artificial e automações robóticas.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <div className="newsletter-input-container">
              <input 
                type="email" 
                placeholder="Seu endereço de email" 
                className="newsletter-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-btn" aria-label="Enviar">
                <Send size={14} />
              </button>
            </div>
            {subscribed && (
              <span style={{ fontSize: '0.75rem', color: '#34d399', display: 'block' }}>
                Inscrito com sucesso! Obrigado.
              </span>
            )}
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 iDisk Solutions. Todos os direitos reservados.</p>
        <div className="footer-bottom-links">
          <a href="#pricing">Privacidade</a>
          <a href="#pricing">Termos de Uso</a>
          <a href="#pricing">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
