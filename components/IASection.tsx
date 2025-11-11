
import React from 'react';
import Section from './Section';

const BrainIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.881 9.303a2 2 0 012.828 0M12 12a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M15.119 9.303a2 2 0 012.828 0M12 21a9 9 0 110-18 9 9 0 010 18z" />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AgentIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
  </svg>
);

const tags = ["Estratégia", "Propósito", "Valores", "Compliance", "Códigos", "Riscos", "Relatórios", "Governança", "Cybersegurança"];

const IASection: React.FC = () => {
  return (
    <Section id="ia">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Inteligência Artificial Aplicada</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto mb-16">
        <div className="text-center p-6 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex justify-center mb-4"><BrainIcon /></div>
          <h3 className="text-xl font-semibold text-white mb-2">Pensamento Crítico</h3>
          <p className="text-slate-400">Formação do pensamento crítico em contextos complexos.</p>
        </div>
        <div className="text-center p-6 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex justify-center mb-4"><CheckIcon /></div>
          <h3 className="text-xl font-semibold text-white mb-2">ComTesta</h3>
          <p className="text-slate-400">Agente pensante de feedback, examinador de hipóteses e estruturador de diagnósticos.</p>
        </div>
        <div className="text-center p-6 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex justify-center mb-4"><AgentIcon /></div>
          <h3 className="text-xl font-semibold text-white mb-2">Agentes IA Especializados</h3>
          <p className="text-slate-400">Análise de problemas, exploração de cenários e orientação neutra.</p>
        </div>
      </div>

      <div className="text-center mt-20">
        <h3 className="text-2xl font-semibold text-white mb-6">Conexões Organizacionais Personalizadas</h3>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {tags.map(tag => (
            <span key={tag} className="bg-slate-700 text-slate-300 text-sm font-medium px-4 py-2 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default IASection;
