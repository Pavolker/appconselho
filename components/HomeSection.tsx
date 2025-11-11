
import React from 'react';

const HomeSection: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight animate-fade-in-down">
          Alta Performance para Colegiados
          <br />
          <span className="text-blue-400">na Era IA</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-300 mb-8 animate-fade-in-up delay-200">
          Competências Humanas e Agentes Especializados
        </h2>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-400 animate-fade-in-up delay-500">
          Um programa para conselhos que pensam, decidem e agem com excelência na era da inteligência artificial.
        </p>
      </div>
    </section>
  );
};

export default HomeSection;
