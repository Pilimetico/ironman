import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-iron-dark/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* LOGO WANAKO IMAGE WITH "by" PREFIX */}
        <div className="flex items-center gap-3">
          <span className="font-cursive text-white text-xl md:text-2xl opacity-90 select-none pb-1">
            by
          </span>
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/bq14bBZ/Captura-de-pantalla-2025-07-31-130943-2-1.webp" 
              alt="WANAKO Travel & Sports" 
              className="h-12 md:h-16 w-auto object-contain"
              onError={(e) => {
                // Fallback to stylized text if image fails
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  parent.innerHTML = '<div class="flex flex-col"><span class="font-condensed font-black text-3xl text-iron-red leading-none uppercase italic">WANAKO</span><span class="font-mono text-[8px] text-white tracking-[0.3em] uppercase">Travel & Sports</span></div>';
                }
              }}
            />
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#paquetes" 
            onClick={(e) => scrollToSection(e, 'paquetes')}
            className="text-white/80 hover:text-white font-condensed font-bold uppercase tracking-wide text-sm transition-colors"
          >
            Paquetes
          </a>
          <a 
            href="#logistica" 
            onClick={(e) => scrollToSection(e, 'logistica')}
            className="text-white/80 hover:text-white font-condensed font-bold uppercase tracking-wide text-sm transition-colors"
          >
            Logística
          </a>
          <a 
            href="#experiencia" 
            onClick={(e) => scrollToSection(e, 'experiencia')}
            className="text-white/80 hover:text-white font-condensed font-bold uppercase tracking-wide text-sm transition-colors"
          >
            Experiencia
          </a>
          <a 
            href="#faq" 
            onClick={(e) => scrollToSection(e, 'faq')}
            className="text-white/80 hover:text-white font-condensed font-bold uppercase tracking-wide text-sm transition-colors"
          >
            FAQ
          </a>
          <Button 
            onClick={(e) => scrollToSection(e as any, 'reserva')} 
            size="sm" 
            variant={scrolled ? 'primary' : 'glass'}
          >
            Reservar Ahora
          </Button>
        </nav>
      </div>
    </header>
  );
};