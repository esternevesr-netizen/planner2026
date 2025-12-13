import React from 'react';

const Showcase: React.FC = () => {
  return (
    <section className="py-24 px-6 text-center bg-white relative">
      <h2 className="font-serif text-5xl mb-2 text-ink">O Arsenal Completo</h2>
      <p className="font-sans text-xs uppercase tracking-widest text-goldDark mb-16 font-semibold border-b border-gold/30 inline-block pb-2">
        Tudo que você precisa para vencer em 2026
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
        
        <div className="relative group">
          <div className="absolute inset-0 border-2 border-gold transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
          <div className="relative bg-stone-100 aspect-[4/5] overflow-hidden shadow-2xl">
             {/* IMAGEM LAYOUT SEMANAL */}
             <img 
               src="1000131207.jpg" 
               onError={(e) => {
                 e.currentTarget.src='https://github.com/esternevesr-netizen/planner2026/blob/8629f605d8d56106cb57d3f09c8b477f79a1da6d/WhatsApp%20Image%202025-12-11%20at%2021.09.06.jpeg'; 
                 e.currentTarget.classList.add('opacity-50');
               }}
               alt="Layout Semanal" 
               className="w-full h-full object-cover object-center"
             />
          </div>
        </div>

        <div className="text-left space-y-8">
          
          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 flex-shrink-0 border border-gold rounded-full flex items-center justify-center font-serif text-xl italic text-goldDark">01</div>
            <div>
              <h4 className="font-serif text-2xl font-bold text-ink mb-2">Capa & Quadro dos Sonhos</h4>
              <p className="font-sans text-sm text-pencil leading-relaxed">
                Não é só papel. É visualização. Transforme seus sonhos vagos em metas visuais claras e impossíveis de ignorar.
              </p>
            </div>
          </div>

          <div className="w-px h-8 bg-gold/30 ml-6"></div>

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 flex-shrink-0 border border-gold rounded-full flex items-center justify-center font-serif text-xl italic text-goldDark">02</div>
            <div>
              <h4 className="font-serif text-2xl font-bold text-ink mb-2">Planejamento Estratégico</h4>
              <p className="font-sans text-sm text-pencil leading-relaxed">
                Visão Anual, Mensal e Semanal. Pare de viver apagando incêndio e comece a agir com intenção e estratégia.
              </p>
            </div>
          </div>

          <div className="w-px h-8 bg-gold/30 ml-6"></div>

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 flex-shrink-0 border border-gold rounded-full flex items-center justify-center font-serif text-xl italic text-goldDark">03</div>
            <div>
              <h4 className="font-serif text-2xl font-bold text-ink mb-2">Rastreador de Hábitos</h4>
              <p className="font-sans text-sm text-pencil leading-relaxed">
                Construa a rotina que vai te levar para o próximo nível. A consistência é o segredo que ninguém te conta.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Showcase;
