import React from 'react';

const UrgencyBar: React.FC = () => {
  return (
    <div className="w-full bg-ink text-paper text-center py-3 text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase sticky top-0 z-50 border-b border-gold shadow-md">
      ⚠️ Oferta encerra em breve: Acesso Vitalício + Todos os Bônus
    </div>
  );
};

export default UrgencyBar;