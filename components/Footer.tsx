import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-iron-dark text-gray-400 py-16 border-t border-white/5 relative">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center gap-6">
        
        <div className="flex flex-col items-center">
          <div className="mb-4">
             <img 
              src="https://i.ibb.co/bq14bBZ/Captura-de-pantalla-2025-07-31-130943-2-1.webp" 
              alt="WANAKO Travel & Sports" 
              className="h-12 md:h-16 w-auto object-contain brightness-110"
            />
          </div>
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] font-mono font-bold text-gray-500">
            Logística y experiencias deportivas.
          </p>
        </div>

      </div>
    </footer>
  );
};