import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const scrollToPackages = () => {
    document.getElementById('paquetes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen min-h-[800px] flex flex-col overflow-hidden bg-iron-dark">
      {/* Background Image with gritty treatment */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-iron-dark via-transparent to-transparent z-20 pointer-events-none"></div>
        <img
          src="https://i.ibb.co/LdFXzwr4/FOTO-Principal-HERO.png"
          alt="Ironman Cyclist" 
          className="w-full h-full object-cover object-center grayscale contrast-125 opacity-70"
        />
      </div>

      <div className="relative z-20 flex-grow flex items-center pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl">
            {/* Top Tag */}
            <div className="inline-flex items-center gap-2 border border-white/20 bg-black/50 backdrop-blur px-3 py-1 mb-6">
              <div className="w-2 h-2 bg-iron-red animate-pulse"></div>
              <span className="text-white font-mono text-[10px] uppercase tracking-[0.3em]">
                Travel Logistics by WANAKO
              </span>
            </div>

            {/* Massive Typography */}
            <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-condensed font-black text-white leading-[0.8] tracking-wide uppercase mb-4 mix-blend-overlay opacity-50 select-none">
              Ironman
            </h1>
            <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-condensed font-black text-white leading-[0.8] tracking-tighter uppercase mb-8 relative">
              <span className="text-iron-red">70.3</span> San Juan
            </h1>

            <div className="flex flex-col md:flex-row items-start md:items-end gap-8 border-l-2 border-iron-red pl-6 md:pl-10">
              <p className="text-xl md:text-2xl text-gray-200 font-sans font-medium tracking-tight leading-snug md:whitespace-nowrap">
                Alojamiento, traslados y logística de bicicleta para atletas.
              </p>

              <Button 
                onClick={scrollToPackages} 
                size="lg" 
                variant="primary"
                className="w-full md:w-auto whitespace-nowrap"
              >
                RESERVAR PAQUETE <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Strip Bottom */}
      <div className="relative z-20 bg-iron-red text-black overflow-hidden py-3 border-y border-black">
        <div className="animate-marquee whitespace-nowrap flex gap-8 items-center">
             {[...Array(10)].map((_, i) => (
               <span key={i} className="text-2xl font-condensed font-black uppercase tracking-widest flex items-center gap-8">
                 WANAKO Travel & Sports <span className="w-3 h-3 bg-black transform rotate-45"></span> San Juan 70.3 Logistics <span className="w-3 h-3 bg-black transform rotate-45"></span>
               </span>
             ))}
        </div>
      </div>
    </div>
  );
};