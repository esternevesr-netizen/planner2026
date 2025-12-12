import React from 'react';

const Covers: React.FC = () => {
  return (
    <section className="bg-offwhite py-24 px-6 border-b border-gold/30">
      <div className="text-center mb-12">
        <h2 className="font-serif text-4xl text-ink">Sua Vibe, Suas Regras</h2>
        <p className="font-sans text-xs uppercase tracking-widest text-goldDark mt-4">
          Você escolhe qual capa combina mais com seu momento. <br />Todas inclusas no pacote.
        </p>
      </div>

      {/* Grid de Capas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Capa 1: Minimalist */}
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[3/4] bg-stone-100 shadow-xl border border-gray-200 p-2 transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
             <div className="w-full h-full flex flex-col items-center justify-center border border-gray-100 relative overflow-hidden">
                <img 
                  src="1000131196.jpg" 
                  onError={(e) => {
                    e.currentTarget.src='https://placehold.co/300x400/fff/ccc?text=Capa+Minimalist'; 
                    e.currentTarget.classList.add('opacity-50');
                  }}
                  alt="Capa Minimalista Branca" 
                  className="w-full h-full object-cover object-center"
                />
             </div>
          </div>
          <h4 className="mt-6 font-serif text-xl text-ink">Minimalist Chic</h4>
          <p className="text-xs font-sans text-pencil mt-1 uppercase tracking-wider">Clean & Sofisticada</p>
        </div>

        {/* Capa 2: Dark Luxury */}
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[3/4] bg-stone-900 shadow-xl border border-gray-800 p-2 transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
             <div className="w-full h-full flex flex-col items-center justify-center border border-gray-800 relative overflow-hidden">
                <img 
                  src="1000131190.jpg" 
                  onError={(e) => {
                    e.currentTarget.src='https://placehold.co/300x400/222/555?text=Capa+Dark'; 
                    e.currentTarget.classList.add('opacity-50');
                  }}
                  alt="Capa Preta Dark Luxury" 
                  className="w-full h-full object-cover object-center"
                />
             </div>
          </div>
          <h4 className="mt-6 font-serif text-xl text-ink">Dark Luxury</h4>
          <p className="text-xs font-sans text-pencil mt-1 uppercase tracking-wider">Poder & Foco</p>
        </div>

        {/* Capa 3: Soft Floral */}
        <div className="flex flex-col items-center group">
          <div className="w-full aspect-[3/4] bg-pink-50 shadow-xl border border-pink-100 p-2 transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl">
             <div className="w-full h-full flex flex-col items-center justify-center border border-pink-50 relative overflow-hidden">
                <img 
                  src="1000131193.jpg" 
                  onError={(e) => {
                    e.currentTarget.src='https://placehold.co/300x400/fce7f3/f9a8d4?text=Capa+Floral'; 
                    e.currentTarget.classList.add('opacity-50');
                  }}
                  alt="Capa Soft Floral Rosada" 
                  className="w-full h-full object-cover object-center"
                />
             </div>
          </div>
          <h4 className="mt-6 font-serif text-xl text-ink">Soft Romantic</h4>
          <p className="text-xs font-sans text-pencil mt-1 uppercase tracking-wider">Leveza & Inspiração</p>
        </div>
      </div>
    </section>
  );
};

export default Covers;