import React, { useState } from 'react';
import { Send, Plus, X } from 'lucide-react';

const WHATSAPP_CONTACT_PHONE = "5511999999999"; // TODO: Substitua pelo número da sua startup

export default function StorageCalculator() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [services, setServices] = useState(['']);

  const addService = () => {
    setServices(prev => [...prev, '']);
  };

  const removeService = (index) => {
    setServices(prev => prev.filter((_, i) => i !== index));
  };

  const updateService = (index, value) => {
    setServices(prev => prev.map((s, i) => (i === index ? value : s)));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const filledServices = services.filter(s => s.trim() !== '');

    const formattedText = `Olá iDisk Solutions! Gostaria de solicitar um orçamento.

*Dados de Contato:*
• E-mail: ${email}
• WhatsApp: ${phone}

*Descrição do Projeto:*
${description || 'Não informado.'}

*Serviços Solicitados:*
${filledServices.length > 0
  ? filledServices.map((s, i) => `${i + 1}. ${s}`).join('\n')
  : 'Nenhum serviço específico listado.'}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_CONTACT_PHONE}&text=${encodeURIComponent(formattedText)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="calculator" className="section" style={{ background: 'var(--bg-deep)' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-tag" style={{ margin: '0 auto 16px auto' }}>
            <span></span> Orçamento Rápido
          </div>
          <h2>Solicite um Orçamento</h2>
          <p>
            Descreva o que você precisa, adicione os serviços desejados e fale diretamente com o nosso especialista pelo WhatsApp.
          </p>
        </div>

        <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto' }}>
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Contact fields side by side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">E-mail:</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="exemplo@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">WhatsApp (com DDD):</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Project description */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Descrição do projeto:</label>
              <textarea
                className="form-input"
                style={{ minHeight: '100px', resize: 'vertical' }}
                placeholder="Descreva brevemente o que você precisa: automação, site, agente de IA, integrações..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            {/* Dynamic service inputs */}
            <div>
              <label className="form-label" style={{ marginBottom: '12px' }}>Serviços desejados:</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {services.map((service, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder={`Ex: Criação de Landing Page, Bot WhatsApp, Automação RPA...`}
                      value={service}
                      onChange={(e) => updateService(idx, e.target.value)}
                    />
                    {services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeService(idx)}
                        style={{
                          background: 'rgba(255,80,80,0.15)',
                          border: '1px solid rgba(255,80,80,0.3)',
                          borderRadius: '10px',
                          padding: '10px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.2s ease',
                          flexShrink: 0
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,80,80,0.3)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,80,80,0.15)'; }}
                      >
                        <X size={16} color="#ff5050" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addService}
                  className="btn btn-outline"
                  style={{ alignSelf: 'flex-start', padding: '8px 16px', fontSize: '0.85rem', borderRadius: '10px' }}
                >
                  <Plus size={16} /> Adicionar serviço
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px 28px', marginTop: '8px' }}
            >
              <Send size={16} /> Solicitar Orçamento via WhatsApp
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
