import React, { useState, useEffect } from 'react';
import { Search, Code, Settings, Rocket, Wrench, Cpu } from 'lucide-react';

export default function SecuritySection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 5);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="security" className="section">
      <div className="container security-layout">
        <div className="security-content">
          <div className="hero-tag">
            <span></span> Nosso Processo
          </div>
          <h2>Como criamos a automação perfeita</h2>
          <p>
            Desenvolver soluções de software e IA sob medida exige método. Seguimos uma pipeline rigorosa para garantir estabilidade, segurança e retorno sobre investimento imediato para a sua empresa.
          </p>

          <div className="security-steps">
            <div className={`security-step ${activeStep === 1 ? 'active' : ''}`} style={{ opacity: activeStep === 1 || activeStep === 0 ? 1 : 0.6, transition: 'opacity 0.3s' }}>
              <div className="step-num">1</div>
              <div className="step-text">
                <h4>1. Imersão e Mapeamento de Gargalos</h4>
                <p>Analisamos a rotina operacional da sua equipe, gravando cliques e formulários para identificar processos repetitivos elegíveis para automação.</p>
              </div>
            </div>

            <div className={`security-step ${activeStep === 2 || activeStep === 3 ? 'active' : ''}`} style={{ opacity: activeStep === 2 || activeStep === 3 || activeStep === 0 ? 1 : 0.6, transition: 'opacity 0.3s' }}>
              <div className="step-num">2</div>
              <div className="step-text">
                <h4>2. Desenvolvimento e Integração de APIs</h4>
                <p>Escrevemos o código dos robôs de RPA e conectamos as APIs necessárias. Em paralelo, treinamos os agentes de IA com sua base de dados interna.</p>
              </div>
            </div>

            <div className={`security-step ${activeStep === 4 ? 'active' : ''}`} style={{ opacity: activeStep === 4 || activeStep === 0 ? 1 : 0.6, transition: 'opacity 0.3s' }}>
              <div className="step-num">3</div>
              <div className="step-text">
                <h4>3. Homologação, Deploy e Suporte</h4>
                <p>Rodamos simulações em ambiente de testes para validar o fluxo. Realizamos o deploy na nuvem e ativamos painéis de monitoramento contínuo.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="security-illustration">
          <div className="cyber-glow-bg"></div>
          
          {/* Connection Lines (SVG) */}
          <svg className="conn-svg">
            {/* Top Left Line */}
            <line x1="160" y1="160" x2="60" y2="60" className={`conn-line ${activeStep === 1 ? 'active' : ''}`} />
            {/* Top Right Line */}
            <line x1="160" y1="160" x2="260" y2="60" className={`conn-line ${activeStep === 2 ? 'active' : ''}`} />
            {/* Bottom Left Line */}
            <line x1="160" y1="160" x2="60" y2="260" className={`conn-line ${activeStep === 3 ? 'active' : ''}`} />
            {/* Bottom Right Line */}
            <line x1="160" y1="160" x2="260" y2="260" className={`conn-line ${activeStep === 4 ? 'active' : ''}`} />

            {/* Animate Data Packets along path */}
            {activeStep === 1 && (
              <circle r="4" className="data-packet">
                <animateMotion 
                  dur="1.5s" 
                  repeatCount="indefinite" 
                  path="M 160 160 L 60 60" 
                />
              </circle>
            )}
            {activeStep === 2 && (
              <circle r="4" className="data-packet">
                <animateMotion 
                  dur="1.5s" 
                  repeatCount="indefinite" 
                  path="M 160 160 L 260 60" 
                />
              </circle>
            )}
            {activeStep === 3 && (
              <circle r="4" className="data-packet">
                <animateMotion 
                  dur="1.5s" 
                  repeatCount="indefinite" 
                  path="M 160 160 L 60 260" 
                />
              </circle>
            )}
            {activeStep === 4 && (
              <circle r="4" className="data-packet">
                <animateMotion 
                  dur="1.5s" 
                  repeatCount="indefinite" 
                  path="M 160 160 L 260 260" 
                />
              </circle>
            )}
          </svg>

          {/* Central Core Node */}
          <div className="center-node">
            <Cpu size={28} style={{ color: '#fff' }} />
          </div>

          {/* Pipeline Node Locations */}
          <div className="outer-nodes">
            <div className={`outer-node node-top-left ${activeStep === 1 ? 'active' : ''}`} title="Mapeamento de Processos">
              <Search size={20} />
              <span style={{ position: 'absolute', top: '-24px', fontSize: '0.65rem', whiteSpace: 'nowrap', color: 'var(--color-text-secondary)' }}>1. Mapeamento</span>
            </div>
            <div className={`outer-node node-top-right ${activeStep === 2 ? 'active' : ''}`} title="Arquitetura & Conexão">
              <Settings size={20} />
              <span style={{ position: 'absolute', top: '-24px', fontSize: '0.65rem', whiteSpace: 'nowrap', color: 'var(--color-text-secondary)' }}>2. Integrações</span>
            </div>
            <div className={`outer-node node-bottom-left ${activeStep === 3 ? 'active' : ''}`} title="Desenvolvimento & Treinamento">
              <Code size={20} />
              <span style={{ position: 'absolute', bottom: '-24px', fontSize: '0.65rem', whiteSpace: 'nowrap', color: 'var(--color-text-secondary)' }}>3. Codificação</span>
            </div>
            <div className={`outer-node node-bottom-right ${activeStep === 4 ? 'active' : ''}`} title="Implantação em Nuvem">
              <Rocket size={20} />
              <span style={{ position: 'absolute', bottom: '-24px', fontSize: '0.65rem', whiteSpace: 'nowrap', color: 'var(--color-text-secondary)' }}>4. Deploy & SLA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
