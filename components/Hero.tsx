import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="flex flex-col items-center text-center px-6 pt-20 pb-12 relative overflow-hidden">
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mb-8"></div>

      <span className="font-sans text-xs uppercase tracking-[0.4em] text-goldDark mb-6 font-semibold">
        Chega de Promessas Vazias
      </span>
      
      <h1 className="font-serif text-5xl md:text-7xl font-medium leading-[1.1] mb-6 text-ink drop-shadow-sm">
        2025 foi um <span className="italic font-light text-stone-500 border-b-2 border-gold/50">lixo</span> pra você, <br />
        <span className="text-3xl md:text-5xl block mt-4 text-pencil font-normal">e a culpa foi da sua desorganização.</span>
      </h1>
      
      <div className="bg-white border-l-4 border-gold p-6 max-w-2xl mx-auto shadow-card my-8 relative">
        <p className="font-sans font-light text-base md:text-lg text-pencil leading-relaxed italic">
          "Pare de ver a vida dos seus sonhos no Instagram e comece a construí-la. Sem precisar virar a 'louca da organização' ou gastar rios de dinheiro."
        </p>
        <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gold border-2 border-white shadow-sm"></div>
      </div>

      <div className="mt-8 mb-12 w-full max-w-4xl mx-auto p-2 bg-white border border-gold/30 shadow-2xl relative z-10 transform hover:scale-[1.01] transition-transform duration-500">
         <div className="w-full aspect-[16/9] bg-stone-100 flex items-center justify-center overflow-hidden relative">
            {/* MOCKUP PRINCIPAL */}
            <img 
              src="1000131200.jpg" 
              onError={(e) => {
                e.currentTarget.src='https://placehold.co/800x450/f5f5f4/a8a29e?text=Mockup+Planner+Mesa'; 
                e.currentTarget.classList.add('opacity-50');
              }}
              alt="Planner 2026 Mockup na Mesa" 
              className="w-full h-full object-cover object-center opacity-90 hover:opacity-100 transition-opacity"
            />
         </div>
         <div className="absolute bottom-4 right-4 bg-white/90 px-4 py-2 text-xs font-serif italic text-goldDark border border-gold/20 backdrop-blur-sm">
            Design Minimalista & Premium
         </div>
      </div>

      <a href="#oferta" className="bg-ink text-paper px-12 py-5 font-sans text-sm uppercase tracking-[0.2em] btn-hover border border-gold relative z-10 font-medium">
        Quero Retomar o Controle
      </a>
    </header>
  );
};

export default Hero;