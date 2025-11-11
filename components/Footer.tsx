
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-6 text-center text-slate-500">
        <p>&copy; {currentYear} Centauro IA. Todos os direitos reservados.</p>
        <p className="mt-2">Versão 1.0 - MDH - Copywrite - 2025</p>
      </div>
    </footer>
  );
};

export default Footer;
