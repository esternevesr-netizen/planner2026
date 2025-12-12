import React from 'react';

const Objections: React.FC = () => {
  return (
    <section className="bg-stone-50 px-6 py-24 border-y border-gold/30 relative overflow-hidden">
      <div className="text-center mb-16">
        <span className="font-sans text-xs uppercase tracking-[0.2em] text-goldDark border border-gold px-4 py-1 rounded-full">Mindset</span>
        <h2 className="font-serif text-4xl mt-4 text-ink">Quebrando suas desculpas</h2>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        
        <div className="bg-white p-8 shadow-card border-t-4 border-gold group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-2xl font-bold text-ink">"Eu não tenho tempo"</h3>
            <span className="font-script text-3xl text-gold/50 group-hover:text-gold transition-colors">01</span>
          </div>
          <p className="font-sans font-light text-sm leading-6 text-pencil">
            Você tem tempo pra rolar o feed por horas vendo a vida que queria ter. Se você organizasse seu dia, sobraria tempo até para cuidar de você mesma. <span className="font-bold text-ink">Prioridade é escolha.</span>
          </p>
        </div>

        <div className="bg-white p-8 shadow-card border-t-4 border-ink group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-2xl font-bold text-ink">"Nunca termino planners"</h3>
            <span className="font-script text-3xl text-gold/50 group-hover:text-gold transition-colors">02</span>
          </div>
          <p className="font-sans font-light text-sm leading-6 text-pencil">
            Claro, você compra planners infantis que não foram feitos para a vida real. O Planner Ultimate é <span className="italic text-goldDark">Chic e Funcional</span>. Dá prazer de abrir e é intuitivo.
          </p>
        </div>

        <div className="bg-white p-8 shadow-card border-t-4 border-ink group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-2xl font-bold text-ink">"Tô sem dinheiro"</h3>
            <span className="font-script text-3xl text-gold/50 group-hover:text-gold transition-colors">03</span>
          </div>
          <p className="font-sans font-light text-sm leading-6 text-pencil">
            O Planner custa menos que aquele café caro que você compra só pela foto. É um investimento ridículo para controlar o dinheiro que some da sua mão todo mês.
          </p>
        </div>

        <div className="bg-white p-8 shadow-card border-t-4 border-gold group hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-2xl font-bold text-ink">"Não sei usar PDF"</h3>
            <span className="font-script text-3xl text-gold/50 group-hover:text-gold transition-colors">04</span>
          </div>
          <p className="font-sans font-light text-sm leading-6 text-pencil">
            Se você sabe usar o Instagram, sabe usar o Planner. Abre no celular, no tablet, no computador. Ou imprime e usa caneta, se preferir o toque do papel.
          </p>
        </div>

      </div>
      
      <div className="absolute top-1/2 left-0 w-full h-px bg-gold/20 -translate-y-1/2 z-0 hidden md:block"></div>
      <div className="absolute left-1/2 top-0 w-px h-full bg-gold/20 -translate-x-1/2 z-0 hidden md:block"></div>
    </section>
  );
};

export default Objections;