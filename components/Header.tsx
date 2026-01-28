import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Countdown Logic
    const now = new Date();
    let targetYear = now.getFullYear();
    
    // Mes 2 es Marzo (0 = Enero, 1 = Febrero, 2 = Marzo)
    const eventDateThisYear = new Date(targetYear, 2, 29, 7, 0, 0);

    // Si la fecha ya pasó este año, apuntar al próximo
    if (now.getTime() > eventDateThisYear.getTime()) {
      targetYear += 1;
    }

    const targetDate = new Date(targetYear, 2, 29, 7, 0, 0).getTime(); 

    const updateTimer = () => {
      const currentTime = new Date().getTime();
      const distance = targetDate - currentTime;
      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    const interval = setInterval(updateTimer, 1000);
    updateTimer();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // Mobile: Absolute (scrolls), Desktop: Fixed (sticky header)
    <header className="absolute md:fixed top-0 w-full z-50 flex flex-col font-sans">
      
      {/* Top Countdown Bar - Fixed on Mobile to stay visible */}
      <div className="fixed top-0 left-0 right-0 z-[60] md:relative md:z-auto bg-black text-white py-3 md:py-4 border-b border-gray-800 transition-all shadow-md md:shadow-none">
         <div className="container mx-auto px-4 flex justify-between items-center font-condensed font-bold uppercase tracking-widest">
            <span className="hidden sm:inline text-iron-red opacity-90 text-sm md:text-lg tracking-[0.2em]">Ironman 70.3 San Juan</span>
            <div className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-end">
               <span className="text-white text-xs md:text-sm font-medium tracking-wide">Cuenta regresiva:</span>
               <div className="flex gap-2 md:gap-3 text-white tabular-nums items-end leading-none">
                  <span className="flex items-baseline">
                    <span className="text-iron-red text-2xl md:text-3xl font-black mr-0.5">{timeLeft.days}</span>
                    <span className="text-xs md:text-sm text-gray-400">d</span>
                  </span>
                  <span className="text-gray-700 text-xl md:text-2xl self-center pb-1">:</span>
                  <span className="flex items-baseline">
                    <span className="text-iron-red text-2xl md:text-3xl font-black mr-0.5">{timeLeft.hours.toString().padStart(2, '0')}</span>
                    <span className="text-xs md:text-sm text-gray-400">h</span>
                  </span>
                  <span className="text-gray-700 text-xl md:text-2xl self-center pb-1">:</span>
                  <span className="flex items-baseline">
                    <span className="text-iron-red text-2xl md:text-3xl font-black mr-0.5">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                    <span className="text-xs md:text-sm text-gray-400">m</span>
                  </span>
                  <span className="text-gray-700 text-xl md:text-2xl self-center pb-1">:</span>
                  <span className="flex items-baseline">
                    <span className="text-iron-red text-2xl md:text-3xl font-black mr-0.5">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                    <span className="text-xs md:text-sm text-gray-400">s</span>
                  </span>
               </div>
            </div>
         </div>
      </div>

      {/* Main Navbar - Added Top Margin on Mobile to clear the fixed countdown */}
      <div className={`transition-all duration-300 w-full mt-[50px] md:mt-0 ${scrolled ? 'bg-iron-dark/95 backdrop-blur-md py-2 shadow-lg' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* LOGO WANAKO */}
          <div className="flex items-center gap-3">
            <span className="font-cursive text-white text-xl md:text-2xl opacity-90 select-none pb-1">
              by
            </span>
            <div className="flex items-center">
              <img 
                src="https://i.ibb.co/bq14bBZ/Captura-de-pantalla-2025-07-31-130943-2-1.webp" 
                alt="WANAKO Travel & Sports" 
                className="h-10 md:h-16 w-auto object-contain"
                onError={(e) => {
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
      </div>
    </header>
  );
};