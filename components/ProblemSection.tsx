import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="px-6 py-20 relative bg-white">
      <div className="absolute top-0 left-1/2 w-px h-20 bg-gradient-to-b from-gold to-transparent -translate-x-1/2"></div>

      <div className="max-w-3xl mx-auto relative">
        <div className="text-center mb-12">
          <h2 className="font-script text-6xl text-goldDark mb-2 transform -rotate-2">Acorda, princesa...</h2>
        </div>

        <div className="float-right ml-6 mb-6 w-48 h-64 border-4 border-offwhite shadow-lg transform rotate-2 hidden md:block">
           <div className="w-full h-full bg-stone-200 overflow-hidden relative">
              {/* IMAGEM MULHER ESTRESSADA */}
              <img 
                src="1000131205.jpg" 
                onError={(e) => {
                  e.currentTarget.src='https://placehold.co/300x400/e7e5e4/a8a29e?text=Mulher+Estressada'; 
                  e.currentTarget.classList.add('opacity-50');
                }}
                alt="Mulher estressada com as mãos no rosto" 
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              />
           </div>
        </div>

        <div className="font-serif text-xl md:text-2xl leading-relaxed text-pencil space-y-6 bg-offwhite p-8 md:p-12 border border-gold/20 shadow-card">
          <p>
            Todo dia 31 de dezembro é o mesmo circo: você veste branco, pula ondinha, come lentilha e promete que <span className="italic text-goldDark">"esse ano vai ser diferente"</span>.
          </p>
          
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-gold flex-1"></div>
            <span className="font-sans font-bold text-sm uppercase tracking-widest text-ink">Spoiler: Não vai.</span>
            <div className="h-px bg-gold flex-1"></div>
          </div>

          <p>
            Não vai porque você continua confiando na sua cabeça (que vive sobrecarregada) ou usando aquele caderno barato que você abandona em fevereiro.
          </p>
          
          <div className="bg-white p-6 border-l-4 border-ink italic text-lg shadow-sm">
            "Ai, mas eu sou desorganizada de nascença..."
          </div>
          
          <p>
            <span className="font-bold underline decoration-gold decoration-2 underline-offset-4">Mentira.</span> Você só não tem as ferramentas certas. O <span className="font-bold text-ink">Planner Ultimate 2026</span> não é um PDF bonitinho. É a estrutura mental que você precisa pra parar de procrastinar.
          </p>
        </div>
        <div className="clear-both"></div>
      </div>
    </section>
  );
};

export default ProblemSection;