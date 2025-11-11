
import React, { useState } from 'react';
import Section from './Section';

const individuais = [
  "Avaliação argumentativa", "Pensamento crítico", "Clareza analítica",
  "Assertividade racional", "Responsabilidade epistêmica", "Autodesenvolvimento contínuo",
  "Ampliação da consciência situacional", "Capacidade de antecipação"
];

const coletivas = [
  "Melhores soluções", "Eficácia coletiva ampliada",
  "Redução de evasivas cognitivas", "Gestão ativa de culturas de decisão"
];

type ViewType = 'individuais' | 'coletivas';

const EvolucoesSection: React.FC = () => {
  const [view, setView] = useState<ViewType>('individuais');

  const content = view === 'individuais' ? individuais : coletivas;

  return (
    <Section id="evolucoes" className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Evoluções Humanas</h2>
      <div className="flex justify-center mb-8">
        <div className="bg-slate-800 p-1 rounded-full flex space-x-1">
          <button
            type="button"
            aria-pressed={view === 'individuais'}
            onClick={() => setView('individuais')}
            className={`px-6 py-2 rounded-full transition-colors duration-300 text-sm md:text-base ${view === 'individuais' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
          >
            Individuais
          </button>
          <button
            type="button"
            aria-pressed={view === 'coletivas'}
            onClick={() => setView('coletivas')}
            className={`px-6 py-2 rounded-full transition-colors duration-300 text-sm md:text-base ${view === 'coletivas' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
          >
            Coletivas
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {content.map((item, index) => (
          <div key={`${view}-${index}`} className="bg-slate-800 p-6 rounded-lg shadow-md border border-slate-700 transform hover:-translate-y-1 transition-transform duration-300">
            <p className="text-white font-medium">{item}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default EvolucoesSection;
