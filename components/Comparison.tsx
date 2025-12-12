import React from 'react';

const Comparison: React.FC = () => {
  return (
    <section className="bg-ink text-paper py-24 px-6 relative overflow-hidden">
      <h2 className="font-serif text-4xl text-center mb-16 relative z-10 gold-gradient-text">Escolha seu futuro</h2>
      
      <div className="flex flex-col md:flex-row justify-center gap-10 max-w-4xl mx-auto relative z-10">
        <div className="flex-1 border border-stone-800 p-10 opacity-60 hover:opacity-100 transition-opacity bg-stone-900/50">
          <h3 className="font-sans text-xs uppercase tracking-widest text-stone-500 mb-8 border-b border-stone-800 pb-4">A "Deixa a vida me levar"</h3>
          <ul className="space-y-6 font-serif text-xl text-stone-400">
            <li className="flex items-center gap-4"><span className="text-red-900 text-2xl">✕</span> Acorda atrasada e estressada.</li>
            <li className="flex items-center gap-4"><span className="text-red-900 text-2xl">✕</span> Esquece compromissos.</li>
            <li className="flex items-center gap-4"><span className="text-red-900 text-2xl">✕</span> Chega em dez/26 no mesmo lugar.</li>
            <li className="flex items-center gap-4"><span className="text-red-900 text-2xl">✕</span> Vive falida e cansada.</li>
          </ul>
        </div>

        <div className="flex-1 border-2 border-gold p-10 bg-stone-900 shadow-[0_0_50px_rgba(204,164,118,0.2)] transform md:-translate-y-4 relative">
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-gold text-ink text-xs font-bold px-6 py-2 uppercase tracking-widest shadow-lg">
            Você com o Planner
          </div>
          <h3 className="font-sans text-xs uppercase tracking-widest text-gold mb-8 border-b border-stone-700 pb-4">A Patroa</h3>
          <ul className="space-y-6 font-serif text-xl text-white">
            <li className="flex items-center gap-4"><span className="text-gold text-2xl">✓</span> Rotina estética e organizada.</li>
            <li className="flex items-center gap-4"><span class="text-gold text-2xl">✓</span> Metas batidas antes de novembro.</li>
            <li className="flex items-center gap-4"><span class="text-gold text-2xl">✓</span> Tempo para skincare e academia.</li>
            <li className="flex items-center gap-4"><span class="text-gold text-2xl">✓</span> 2026 dominado.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Comparison;