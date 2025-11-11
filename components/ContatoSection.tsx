
import React, { useState } from 'react';
import Section from './Section';

const ContatoSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', org: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const webhook = (process.env.CONTACT_WEBHOOK_URL as string | undefined) || '';

    if (!webhook) {
      console.log('Form data (sem webhook configurado):', formData);
      setSubmitted(true);
      return;
    }

    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        throw new Error(`Falha ao enviar: ${res.status}`);
      }
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Não foi possível enviar sua mensagem. Tente novamente mais tarde.');
    }
  };

  return (
    <Section id="contato">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Contato</h2>
      </div>
      <div className="max-w-2xl mx-auto bg-slate-800 p-8 rounded-lg shadow-xl border border-slate-700">
        {submitted ? (
          <div className="text-center text-white py-10">
            <h3 className="text-2xl font-bold mb-4">Obrigado!</h3>
            <p className="text-slate-300">Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="text-red-400 text-sm" role="alert">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
              <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            </div>
            <div>
              <label htmlFor="org" className="block text-sm font-medium text-slate-300 mb-2">Cargo/Organização</label>
              <input type="text" name="org" id="org" required value={formData.org} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Mensagem</label>
              <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500">
                Enviar
              </button>
            </div>
          </form>
        )}
      </div>
    </Section>
  );
};

export default ContatoSection;
