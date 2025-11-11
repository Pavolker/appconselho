
import React from 'react';
import Section from './Section';

const FundamentoSection: React.FC = () => {
  return (
    <Section id="fundamento" className="bg-slate-800/50">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">Fundamento Centauro</h2>
        <div className="my-10">
          <p className="text-3xl md:text-5xl font-extrabold tracking-wider text-white flex justify-center items-center gap-4 md:gap-8">
            <span className="opacity-70">pensar</span>
            <span className="text-blue-400 text-4xl md:text-6xl">→</span>
            <span>decidir</span>
            <span className="text-blue-400 text-4xl md:text-6xl">→</span>
            <span className="opacity-70">agir</span>
          </p>
        </div>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
          Cultura é uma prática. Colegiados de alta performance cultivam coerência, clareza e ação coordenada. Esse é o fundamento Centauro.
        </p>
      </div>
    </Section>
  );
};

export default FundamentoSection;
