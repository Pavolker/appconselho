
import React from 'react';
import Section from './Section';

const programItems = [
  { title: "Assessment", description: "Diagnóstico aprofundado das competências e dinâmicas do colegiado." },
  { title: "Mentoring estratégico", description: "Acompanhamento personalizado para líderes e membros do conselho." },
  { title: "Capacitação", description: "Workshops e treinamentos focados em habilidades críticas para a era da IA." },
  { title: "Agentes de IA", description: "Ferramentas de IA customizadas para apoiar a análise e decisão." },
  { title: "ComTesta", description: "Agente de IA para feedback, teste de hipóteses e estruturação de diagnósticos." },
  { title: "Fórum de casos", description: "Discussão e aprendizado colaborativo com base em cenários reais." }
];

const ProgramCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="group relative bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 transition-all duration-300 hover:border-blue-500 hover:shadow-blue-500/20 transform hover:-translate-y-2 overflow-hidden">
    <div className="transition-all duration-300">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 transition-opacity duration-300 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40 overflow-hidden">
        {description}
      </p>
    </div>
    <div className="absolute top-6 right-6 text-slate-600 group-hover:text-blue-400 transition-colors duration-300">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  </div>
);


const ProgramaSection: React.FC = () => {
  return (
    <Section id="programa" className="bg-slate-800/50">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">O Programa</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {programItems.map(item => (
          <ProgramCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
    </Section>
  );
};

export default ProgramaSection;
