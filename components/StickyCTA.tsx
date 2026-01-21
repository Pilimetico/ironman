import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('reserva')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsapp = () => {
    window.open('https://wa.me/14434687891?text=Hola! Quisiera más información sobre la logística para el Ironman 70.3 San Juan.', '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 md:hidden flex gap-3 animate-slide-up">
      <button 
        onClick={openWhatsapp}
        className="flex items-center justify-center w-14 h-12 bg-green-500 rounded text-white shadow-lg shrink-0 hover:bg-green-600 transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
      <button 
        onClick={scrollToForm}
        className="flex-grow bg-iron-red text-black font-condensed font-bold uppercase text-lg rounded shadow-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors"
      >
        Reservar Cupo <ArrowUpRight className="w-5 h-5" />
      </button>
    </div>
  );
};