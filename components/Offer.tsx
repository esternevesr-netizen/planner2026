import React from 'react';

const Offer: React.FC = () => {
  return (
    <section id="oferta" className="py-24 px-6 text-center bg-offwhite relative overflow-hidden">
        
      <div className="max-w-2xl mx-auto bg-white p-2 shadow-2xl border border-gold/50 relative z-10">
        <div className="border border-gold p-10 md:p-16 relative">
          {/* Etiqueta Luxo */}
          <div className="absolute -top-4 inset-x-0 flex justify-center">
            <span className="bg-ink text-gold px-6 py-2 text-xs font-bold uppercase tracking-widest shadow-lg">Oferta Limitada</span>
          </div>

          <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-pencil mb-4 mt-4">Kit 2026 Ultimate</h3>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-ink mb-8 gold-gradient-text">
            Acesso Vitalício
          </h2>

          <div className="text-left space-y-4 font-serif text-xl text-pencil mb-10 border-y border-stone-100 py-8">
            <p className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> Planner Digital 2026
                </span> 
                <span className="line-through opacity-30 text-sm">R$ 97,00</span>
            </p>
            <p className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> Bonus: Pack 3 Capas
                </span> 
                <span className="line-through opacity-30 text-sm">R$ 27,00</span>
            </p>
            <p className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> Bonus: Guia de Hábitos
                </span> 
                <span className="line-through opacity-30 text-sm">R$ 19,00</span>
            </p>
            <div className="flex justify-between items-center pt-4 font-bold text-ink">
                <span className="flex items-center gap-2">
                    <span className="text-gold">✦</span> Sua Dignidade de Volta
                </span> 
                <span className="text-xs uppercase bg-gold/20 text-goldDark px-2 py-1">Inestimável</span>
            </div>
          </div>

          <div className="mb-10">
            <p className="font-sans text-xs text-pencil uppercase mb-2 font-bold tracking-widest">Pagamento Único</p>
            <div className="flex justify-center items-baseline gap-2">
              <span className="text-lg text-pencil opacity-50">R$</span>
              <span className="font-serif text-7xl text-ink font-medium">37,00</span>
            </div>
            <p className="font-sans text-xs text-goldDark mt-3 font-medium bg-gold/10 inline-block px-4 py-1 rounded-full">Menos de R$ 0,10 por dia</p>
          </div>

          <a href="https://pay.cakto.com.br/zpjm3js_684464" className="block w-full bg-ink text-paper py-5 font-sans text-sm uppercase tracking-[0.25em] font-bold hover:bg-gold hover:text-white btn-hover transition-colors shadow-lg text-center">
            Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
};

export default Offer;