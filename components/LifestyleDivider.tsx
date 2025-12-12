import React from 'react';

const LifestyleDivider: React.FC = () => {
  return (
    <div 
      className="w-full h-80 relative overflow-hidden bg-fixed bg-center bg-cover" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?q=80&w=2073&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
        <h3 className="font-script text-6xl text-white drop-shadow-lg transform -rotate-3 text-center px-4">
          Você, organizada,<br />é imparável.
        </h3>
      </div>
    </div>
  );
};

export default LifestyleDivider;