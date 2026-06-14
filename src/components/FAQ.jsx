import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'O que é RPA (Robotic Process Automation)?',
      a: 'RPA é o desenvolvimento de robôs de software que emulam ações humanas no computador. Eles conseguem navegar por portais, digitar credenciais, ler arquivos, extrair informações de notas fiscais em PDF e cadastrar dados no seu ERP, eliminando erros manuais e operando 24 horas por dia.'
    },
    {
      q: 'Como os agentes de IA são alimentados com dados da minha empresa?',
      a: 'Utilizamos uma arquitetura moderna chamada RAG (Retrieval-Augmented Generation). Seus documentos corporativos, FAQs e manuais são processados e armazenados em um banco de dados vetorial seguro. Quando o agente recebe uma pergunta, ele consulta essa base para dar uma resposta precisa, sem alucinar ou misturar com informações externas.'
    },
    {
      q: 'As automações rodam nas minhas máquinas ou na nuvem?',
      a: 'Podemos implementar de ambas as formas. Automações baseadas em conexões de APIs e agentes de conversa rodam inteiramente em servidores na nuvem (AWS ou Google Cloud). Já robôs RPA desenvolvidos para interagir com softwares legados instalados localmente rodam em máquinas virtuais na sua infraestrutura.'
    },
    {
      q: 'Vocês oferecem manutenção pós-entrega?',
      a: 'Sim. Todos os nossos projetos possuem garantia de estabilidade e suporte técnico que varia de 30 a 90 dias inclusa na taxa única de setup. Além disso, disponibilizamos planos de suporte mensal (retainer) com SLA dedicado de atendimento para monitorar falhas e adicionar novas melhorias continuamente.'
    },
    {
      q: 'Como funciona a precificação dos projetos sob medida?',
      a: 'A maioria dos projetos de automação e robôs RPA é orçada sob medida através de uma taxa única de desenvolvimento e homologação (setup fee). O valor é calculado baseado no número de fluxos, complexidade das ferramentas envolvidas e volume de APIs integradas.'
    }
  ];

  const handleToggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="section" style={{ background: 'var(--bg-darker)' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-tag" style={{ margin: '0 auto 16px auto' }}>
            <span></span> Dúvidas Frequentes
          </div>
          <h2>Perguntas frequentes sobre automação</h2>
          <p>
            Quer entender melhor a viabilidade de automatizar sua operação? Veja as principais dúvidas.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                className={`faq-item ${isOpen ? 'open' : ''}`} 
                key={idx}
              >
                <button 
                  className="faq-trigger" 
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown size={18} />
                </button>
                <div className="faq-answer-container">
                  <div className="faq-answer">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
