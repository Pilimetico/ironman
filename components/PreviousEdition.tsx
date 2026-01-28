import React from 'react';
import { Instagram, ArrowRight } from 'lucide-react';

const galleryImages = [
  "https://i.ibb.co/LDS58t3y/Relleno-2.png",
  "https://i.ibb.co/qYMb9Xmj/Relleno-3.png",
  "https://i.ibb.co/s9XdVXxB/Relleno-4.png",
  "https://i.ibb.co/G4FWbRTT/Relleno.png"
];

export const PreviousEdition: React.FC = () => {
  return (
    <section className="bg-black relative pt-24 pb-0 border-t border-white/10">
      
      {/* Section Header */}
      <div className="container mx-auto px-4 mb-16 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
            <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-12 h-1 bg-iron-red"></span>
                    <span className="text-iron-red font-mono text-xs uppercase tracking-[0.3em] font-bold">Galería</span>
                </div>
                <h2 className="text-5xl md:text-8xl font-condensed font-black text-white uppercase leading-[0.85]">
                  Momentos <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">Inolvidables</span>
                </h2>
            </div>
            
            <div className="hidden md:flex flex-col items-end text-right">
                <p className="text-gray-400 font-medium text-sm max-w-xs mb-4">
                    Reviví la adrenalina de la edición anterior. <br/>
                    San Juan nos espera con sus paisajes únicos.
                </p>
                <a href="https://www.instagram.com/wanakotravel/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-iron-red hover:text-white transition-colors uppercase font-bold text-xs tracking-widest">
                    Seguinos en Instagram <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </div>
      </div>

      {/* Responsive Masonry/Grid - Full Width on Desktop */}
      <div className="w-full">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((img, idx) => (
                <div key={idx} className="relative h-[400px] lg:h-[600px] overflow-hidden border-r border-t border-white/5 bg-gray-900">
                    {/* Image - Full Color, Static */}
                    <img 
                        src={img} 
                        alt={`Galería ${idx}`} 
                        className="w-full h-full object-cover filter contrast-110"
                    />
                    
                    {/* Subtle Overlay Gradient for atmosphere */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
                </div>
            ))}
         </div>
      </div>

      {/* Mobile only CTA bottom */}
      <div className="md:hidden bg-iron-charcoal p-8 text-center border-t border-white/10">
         <a href="https://www.instagram.com/wanakotravel/" className="inline-flex items-center gap-2 text-white text-sm font-bold uppercase tracking-widest">
            <Instagram className="w-5 h-5 text-iron-red" /> Ver más en Instagram
         </a>
      </div>

    </section>
  );
};