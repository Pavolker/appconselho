
import React from 'react';
import Header from './components/Header';
import HomeSection from './components/HomeSection';
import EvolucoesSection from './components/EvolucoesSection';
import ProgramaSection from './components/ProgramaSection';
import IASection from './components/IASection';
import FundamentoSection from './components/FundamentoSection';
import ContatoSection from './components/ContatoSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 font-sans antialiased">
      <Header />
      <main>
        <HomeSection />
        <EvolucoesSection />
        <ProgramaSection />
        <IASection />
        <FundamentoSection />
        <ContatoSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
