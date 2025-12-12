import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`bg-white border p-4 transition-colors ${isOpen ? 'border-gold' : 'border-stone-200'}`}>
      <button 
        className="w-full font-sans font-bold text-sm uppercase tracking-wider text-ink cursor-pointer flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        <span className={`text-gold text-xl transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
      </button>
      {isOpen && (
        <p className="font-serif text-lg text-pencil mt-4 pl-4 border-l-2 border-gold/30">
          {answer}
        </p>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-24 px-8 max-w-3xl mx-auto relative">
      <h2 className="font-serif text-4xl text-center mb-16 text-ink">Dúvidas Frequentes</h2>
      
      <div className="space-y-4 relative z-10">
        <FAQItem 
          question="Serve para Android e iPhone?"
          answer="Sim. É um arquivo digital universal (PDF Interativo). Funciona no seu celular, tablet, iPad ou computador."
        />
        <FAQItem 
          question="Preciso pagar todo ano?"
          answer="Não. O pagamento é único e o acesso ao Planner 2026 é seu para sempre. Sem mensalidades surpresa."
        />
        <FAQItem 
          question="E se eu não me adaptar?"
          answer="Você tem 7 dias de garantia incondicional. Se achar que organizar a vida não é para você, devolvemos 100% do seu dinheiro."
        />
      </div>
    </section>
  );
};

export default FAQ;