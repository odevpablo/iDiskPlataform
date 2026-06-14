import React, { useState, useEffect } from 'react';

import logoCoca from '../assets/coca.png';
import logoMottu from '../assets/mottu.png';
import logoSimpress from '../assets/simpress.png';
import logoEckermann from '../assets/eckermann.png';
import logoPrefeitura from '../assets/prejeittura.jpg';

export default function Cases() {
  const clientsList = [
    { logo: logoCoca, name: 'Coca-Cola FEMSA' },
    { logo: logoMottu, name: 'Mottu' },
    { logo: logoSimpress, name: 'Simpress' },
    { logo: logoEckermann, name: 'Eckermann' },
    { logo: logoPrefeitura, name: 'Prefeitura' }
  ];

  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % clientsList.length);
        setFading(false);
      }, 400);
    }, 3000);

    return () => clearInterval(interval);
  }, [clientsList.length]);

  return (
    <section id="cases" className="section" style={{ padding: '56px 0', borderBottom: '1px solid var(--border-glass)', background: 'var(--bg-darker)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
            Empresas que confiam na iDisk Solutions
          </p>
        </div>

        <div className="carousel-single">
          <div className={`carousel-logo-wrapper ${fading ? 'fade-out' : 'fade-in'}`}>
            <img
              src={clientsList[current].logo}
              alt={clientsList[current].name}
              className="carousel-logo-img"
            />
          </div>

          {/* Dot indicators */}
          <div className="carousel-dots">
            {clientsList.map((_, idx) => (
              <button
                key={idx}
                className={`carousel-dot ${idx === current ? 'active' : ''}`}
                onClick={() => {
                  setFading(true);
                  setTimeout(() => {
                    setCurrent(idx);
                    setFading(false);
                  }, 400);
                }}
                aria-label={`Ver cliente ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
