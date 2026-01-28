import React from 'react';
import { PackageCard } from './PackageCard';
import { PackageItem } from '../types';
import { AlertTriangle } from 'lucide-react';

const packages: PackageItem[] = [
  {
    id: 'pkg-sprint',
    title: 'Sprint',
    nights: 3,
    description: 'La opción esencial para competir y volver.',
    idealFor: 'Atletas express',
    priceFrom: 'USD 890',
    headerImage: 'https://i.ibb.co/TMYr5XpY/IMG-20240406-081056073.jpg',
    imagePosition: 'object-[50%_75%]',
    features: [
      '3 Noches en Hotel*',
      'Desayuno Nutricional',
      'Traslados Aeropuerto',
      'Logística Día de Carrera'
    ],
    notIncluded: [],
  },
  {
    id: 'pkg-pro',
    title: 'Pro Experience',
    nights: 5,
    description: 'Aclimatación perfecta y descanso total.',
    idealFor: 'El más elegido (80%)',
    priceFrom: 'USD 1,250',
    isRecommended: true,
    headerImage: 'https://i.ibb.co/B5mCvxFh/Del-Bono-Central-PAQUETE-PRO-EXPERIENCE.png', 
    features: [
      '5 Noches Hotel Bono Central ',
      'Early Check-in / Late Check-out',
      'Mecánica de Bici prioritaria',
      'Reconocimiento de circuito',
      'Todos los traslados incluidos'
    ],
    notIncluded: [],
  },
  {
    id: 'pkg-full',
    title: 'Full Week',
    nights: 6,
    description: 'Turismo y recuperación post-carrera.',
    idealFor: 'Viaje con familia',
    priceFrom: 'USD 1,500',
    headerImage: 'https://i.ibb.co/vCqTVPw7/Del-Bono-Park-Paquete-FULL-WEEK.png',
    imagePosition: 'object-top',
    features: [
      '6 Noches Hotel Bono Park',
      'Actividad Post-Carrera (Relax)',
      'Cena de Celebración',
      'Logística para acompañantes',
      'Traslados VIP'
    ],
    notIncluded: [],
  }
];

export const Packages: React.FC = () => {
  const handleSelectPackage = (title: string) => {
    const phoneNumber = "14434687891";
    const message = `Hola! Estoy interesado en adquirir el paquete "${title}" para el Ironman 70.3 San Juan. ¿Podrían darme más información?`;
    const encodedMessage = encodeURIComponent(message);
    // Use location.href for robust mobile redirect
    window.location.href = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  };

  return (
    <section id="paquetes" className="py-24 bg-white relative border-b border-gray-200 overflow-hidden">
      
      {/* BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/MDPct21q/imgi-35-hiking-slider.webp" 
            alt="Fondo Paisaje" 
            className="w-full h-full object-cover opacity-30 filter saturate-[0.8] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-transparent to-white/95"></div>
      </div>

      {/* Grid Pattern Squares */}
      <div className="absolute inset-0 opacity-[0.1] z-0 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      <div className="absolute top-0 right-0 text-[20rem] font-black text-gray-900/5 leading-none -mt-20 -mr-20 select-none z-0">
        70.3
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl w-full flex flex-col items-start text-left">
              <div className="flex items-center gap-2 mb-4 flex-row">
                <span className="w-8 h-1 bg-iron-red"></span>
                <span className="text-iron-red font-mono tracking-[0.3em] uppercase text-xs font-bold">Official Travel Partner</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-condensed font-black text-black uppercase leading-[0.9]">
                Paquetes <br/><span className="text-stroke text-black">Exclusivos</span>
              </h2>
          </div>
          
          <div className="bg-white/90 backdrop-blur border border-orange-100 p-4 rounded-lg flex items-center gap-4 max-w-md w-full animate-pulse-slow shadow-lg">
             <div className="bg-iron-red p-2 rounded-full">
                <AlertTriangle className="w-6 h-6 text-black" />
             </div>
             <div>
                <p className="text-iron-red font-black uppercase text-sm font-condensed tracking-wide">¡Atención Atletas!</p>
                <p className="text-gray-600 text-xs font-medium">Quedan <span className="font-bold text-black">pocos lugares</span>.</p>
                <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
                   <div className="w-[85%] h-full bg-iron-red rounded-full"></div>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-7xl mx-auto mb-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onSelect={handleSelectPackage} />
          ))}
        </div>

        <div className="max-w-7xl mx-auto text-center mt-8">
            <p className="text-gray-500 text-xs md:text-sm font-bold uppercase tracking-wide">
                * Precio por persona en habitación base doble · sujeto a disponibilidad
            </p>
        </div>
      </div>
    </section>
  );
};