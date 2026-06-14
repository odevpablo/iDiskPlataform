import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, Play, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [selectedTemplate, setSelectedTemplate] = useState('whatsapp');
  const [terminalLines, setTerminalLines] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const timerRef = useRef(null);

  const templates = {
    whatsapp: {
      title: 'Agente WhatsApp',
      icon: '💬',
      logs: [
        { text: '> Initializing WhatsApp Sales Agent v1.2...', type: 'cmd' },
        { text: '> Connecting to Meta Cloud API... Connected.', type: 'info' },
        { text: '> Embedding vector database (zero-knowledge cache)... Done.', type: 'info' },
        { text: '> [WEBHOOK] Incoming customer message detected.', type: 'warning' },
        { text: '   Customer: "Olá, gostaria de automatizar meu CRM."', type: 'terminal' },
        { text: '> Analyzing intent via LLM core (GPT-4o/Claude)...', type: 'info' },
        { text: '> Generating contextual response based on company catalog...', type: 'info' },
        { text: '> Sending automated WhatsApp reply (Latency: 0.8s)...', type: 'info' },
        { text: '> [SUCCESS] Message dispatched. Conversation logged in database.', type: 'success' }
      ],
      preview: {
        title: 'Conversa WhatsApp',
        sender: 'iDisk AI Bot',
        message: '🤖 Olá! A iDisk Solutions cria automações de processos (RPA) e agentes de IA personalizados. Posso agendar uma demonstração rápida para te mostrar como economizar até 70% de tempo na sua empresa?'
      }
    },
    rpa: {
      title: 'Extrator RPA',
      icon: '🤖',
      logs: [
        { text: '> Starting Desktop Robotic Process Automation (RPA) bot...', type: 'cmd' },
        { text: '> Listening to email inbox for PDF attachments...', type: 'info' },
        { text: '> [EVENT] Received new email with attachment: invoice_9402.pdf', type: 'warning' },
        { text: '> Downloading document and running OCR layout analysis...', type: 'info' },
        { text: '   Extracted fields: CNPJ: 43.123/0001-92 | Valor: R$ 4.590,00', type: 'terminal' },
        { text: '> Opening ERP system browser workspace...', type: 'info' },
        { text: '> Logging in secure session & auto-filling form data...', type: 'info' },
        { text: '> Generating receipt & uploading copy to cloud storage...', type: 'info' },
        { text: '> [SUCCESS] ERP updated. Flow executed without manual inputs.', type: 'success' }
      ],
      preview: {
        title: 'Histórico RPA (Planilha)',
        sender: 'Robô de Finanças iDisk',
        message: '📊 Linha adicionada no Financeiro Google Sheets:\n[Invoice #9402] - R$ 4.590,00 - Status: Cadastrado no ERP com Sucesso ✅'
      }
    },
    crm: {
      title: 'Sync de CRM',
      icon: '🔄',
      logs: [
        { text: '> Hooking Stripe payment events (webhook_id: wh_8312)...', type: 'cmd' },
        { text: '> [STRIPE] Payment confirmed! customer_email: pedro@email.com', type: 'warning' },
        { text: '   Amount: R$ 6.990,00 | Product: IA & Web Custom Plan', type: 'terminal' },
        { text: '> Syncing customer data to HubSpot API... Done.', type: 'info' },
        { text: '> Creating deal pipeline stage: "Contrato Ativo"...', type: 'info' },
        { text: '> Generating automated welcome email via SendGrid...', type: 'info' },
        { text: '> Sending Slack notification to team channel...', type: 'info' },
        { text: '> [SUCCESS] Lead pipeline synchronized & teams alerted.', type: 'success' }
      ],
      preview: {
        title: 'Canal #vendas Slack',
        sender: 'iDisk Integrator',
        message: '🚀 **Novo Cliente Fechado!**\nNome: Pedro Silva (pedro@email.com)\nPlano: IA & Web Custom (R$ 6.990,00)\nHubSpot: Deal criado automaticamente. Vamos com tudo! 🔥'
      }
    }
  };

  const handleTemplateChange = (templateKey) => {
    if (isRunning) return;
    setSelectedTemplate(templateKey);
    setTerminalLines([]);
    setShowPreview(false);
  };

  const startSimulation = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setIsRunning(true);
    setShowPreview(false);
    setTerminalLines([]);

    const logArray = templates[selectedTemplate].logs;
    let idx = 0;
    
    // Add logs one by one simulating system delay
    timerRef.current = setInterval(() => {
      if (idx < logArray.length) {
        const line = logArray[idx];
        if (line) {
          setTerminalLines(prev => [...prev, line]);
        }
        idx++;
      } else {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setIsRunning(false);
        setShowPreview(true);
      }
    }, 400);
  };

  // Run automatically once on start for premium visual feedback
  useEffect(() => {
    startSimulation();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [selectedTemplate]);

  return (
    <section className="hero">
      <div className="glow-bg">
        <div className="glow-orb-1"></div>
        <div className="glow-orb-2"></div>
      </div>
      
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-tag">
            <span></span> Automações de Processos e Agentes de IA Customizados
          </div>
          <h1>
            Automatize sua empresa com <br />
            <span className="grad-text-cyber">Inteligência Artificial</span> e RPA de Elite.
          </h1>
          <p>
            Desenvolvemos soluções de software sob medida para eliminar tarefas manuais repetitivas, estruturar dados dispersos e integrar IAs de linguagem diretamente nos seus canais de atendimento e CRMs. Reduza custos e escale sua operação de forma inteligente.
          </p>

          <div className="hero-actions">
            <a 
              href="#calculator" 
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Solicitar Orçamento
            </a>
            <a 
              href="#features" 
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Nossos Serviços
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">95%</span>
              <span className="stat-label">Precisão no RPA</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">Até 70%</span>
              <span className="stat-label">Tempo Economizado</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">100%</span>
              <span className="stat-label">Código Personalizado</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glass-card simulator-card">
            <div className="simulator-header">
              <div className="simulator-title">
                <Cpu size={18} className="grad-text-cyber" />
                <span>Simulador de Automação iDisk</span>
              </div>
              <span className="simulator-status">Console Pronto</span>
            </div>

            <p className="sim-selector-title">1. Selecione um Fluxo de Negócio:</p>
            <div className="sim-templates-grid">
              {Object.keys(templates).map(key => (
                <button
                  key={key}
                  className={`sim-template-btn ${selectedTemplate === key ? 'active' : ''}`}
                  onClick={() => handleTemplateChange(key)}
                  disabled={isRunning}
                >
                  <span style={{ fontSize: '1.2rem' }}>{templates[key].icon}</span>
                  <span>{templates[key].title}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <p className="sim-selector-title" style={{ marginBottom: 0 }}>2. Logs de Execução:</p>
              <button 
                onClick={startSimulation} 
                disabled={isRunning}
                className="btn btn-primary" 
                style={{ padding: '6px 12px', fontSize: '0.75rem', borderRadius: '8px', width: 'auto', gap: '4px' }}
              >
                <Play size={10} fill="#fff" />
                {isRunning ? 'Executando...' : 'Testar Fluxo'}
              </button>
            </div>

            <div className="terminal-box">
              {terminalLines.length === 0 && (
                <span className="terminal-line warning">&gt; Clique em 'Testar Fluxo' para ver a simulação...</span>
              )}
              {terminalLines.map((line, index) => (
                <span key={index} className={`terminal-line ${line.type}`}>
                  {line.text}
                </span>
              ))}
            </div>

            {showPreview && (
              <div className="chat-preview">
                <div className="chat-bubble">
                  <div className="chat-bubble-sender">
                    <Terminal size={10} />
                    <span>{templates[selectedTemplate].preview.title} (Saída da Automação)</span>
                  </div>
                  <div style={{ whiteSpace: 'pre-line' }}>
                    {templates[selectedTemplate].preview.message}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
