import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-paper w-full py-16 text-center border-t border-gold relative">
      <p className="font-script text-5xl mb-6 text-gold">Lifestyle & Dreams</p>
      <p className="font-sans text-[10px] uppercase tracking-widest opacity-60 mb-8 max-w-md mx-auto leading-relaxed">
        Se você leu até aqui e ainda está em dúvida,<br />talvez você realmente prefira continuar como está.
      </p>
      <a href="#oferta" className="inline-block border border-gold/50 px-8 py-3 font-sans text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-ink hover:border-gold transition-colors duration-300">
        Decidir Mudar Agora
      </a>
      <div className="mt-16 text-[9px] font-sans text-stone-600 max-w-lg mx-auto leading-relaxed opacity-40">
        Planner 2026 Ultimate Edition © Todos os direitos reservados.<br />
        Nenhuma informação contida neste produto deve ser interpretada como uma garantia de resultados.<br />O seu sucesso depende exclusivamente da sua dedicação.
      </div>
    </footer>
  );
};

export default Footer;