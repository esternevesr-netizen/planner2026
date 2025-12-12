import React from 'react';

const Guarantee: React.FC = () => {
  return (
    <section className="bg-white py-16 px-6 border-b border-gold/20">
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-8 justify-center">
        {/* Selo Visual */}
        <div className="guarantee-seal w-32 h-32 flex-shrink-0 shadow-xl">
          <div className="relative z-10 text-center flex flex-col items-center justify-center h-full">
            <span className="font-script text-2xl text-gold">7 Dias</span>
            <span className="font-sans text-[8px] uppercase tracking-widest text-paper mt-1">Garantia Total</span>
          </div>
        </div>

        <div className="text-center md:text-left">
          <h3 className="font-serif text-2xl text-ink mb-2">Risco Zero Absoluto</h3>
          <p className="font-serif text-lg text-pencil leading-relaxed">
            Você tem 7 dias completos para testar o Planner Ultimate. Se achar que organizar a sua vida não é pra você, basta um e-mail. Devolvemos 100% do seu investimento. Sem perguntas, sem letras miúdas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;