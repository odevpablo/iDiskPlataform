import React from 'react';
import { Cpu, MessageSquare, Layers, Zap, Database, Shield } from 'lucide-react';

export default function Features({ onSelectService }) {
  const servicesList = [
    {
      icon: <Cpu size={24} />,
      title: 'Robôs de Automação (RPA)',
      desc: 'Desenvolvemos robôs web e desktop que copiam ações humanas para preencher formulários, emitir notas fiscais e processar relatórios sem erros.',
      serviceKey: 'rpa'
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'Agentes de IA Personalizados',
      desc: 'Criamos assistentes conversacionais integrados ao WhatsApp e Slack, treinados especificamente com o catálogo e regras da sua empresa.',
      serviceKey: 'ia'
    },
    {
      icon: <Layers size={24} />,
      title: 'Criações Web de Elite',
      desc: 'Desenvolvemos landing pages de conversão e web apps sob medida com desempenho veloz, SEO cirúrgico e interfaces totalmente responsivas.',
      serviceKey: 'web'
    },
    {
      icon: <Zap size={24} />,
      title: 'Integrações de API e Make/Zapier',
      desc: 'Conectamos seus sistemas de faturamento, vendas e CRM para garantir que nenhuma informação se perca e que as tarefas rodem em segundo plano.',
      serviceKey: 'integration'
    },
    {
      icon: <Database size={24} />,
      title: 'Scraping e Coleta de Dados',
      desc: 'Extraímos dados de portais da web de forma estruturada e automatizada, entregando informações prontas em planilhas ou bancos de dados.',
      serviceKey: 'scraping'
    },
    {
      icon: <Shield size={24} />,
      title: 'Consultoria e Arquitetura de Processos',
      desc: 'Ajudamos sua equipe a mapear gargalos manuais e desenhar o fluxo de automação perfeito para economizar centenas de horas operacionais.',
      serviceKey: 'consulting'
    }
  ];

  const handleServiceClick = (key) => {
    if (onSelectService) {
      onSelectService(key);
    }
  };

  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-header">
          <div className="hero-tag" style={{ margin: '0 auto 16px auto' }}>
            <span></span> Nossas Soluções
          </div>
          <h2>Como ajudamos sua empresa a crescer</h2>
          <p>
            Construímos ferramentas focadas em produtividade, conectando tecnologia moderna às necessidades práticas da sua operação diária.
          </p>
        </div>

        <div className="features-grid">
          {servicesList.map((service, idx) => (
            <div className="glass-card" key={idx} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="feature-icon-container">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <button 
                className="btn btn-outline" 
                onClick={() => handleServiceClick(service.serviceKey)}
                style={{ marginTop: '24px', alignSelf: 'flex-start', padding: '8px 16px', fontSize: '0.8rem' }}
              >
                Solicitar Orçamento
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
