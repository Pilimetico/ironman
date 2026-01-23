import React from 'react';
import { Plane, MapPin, Wrench, Utensils, Truck } from 'lucide-react';

const benefits = [
  {
    icon: <Plane className="w-8 h-8 md:w-10 md:h-10" />,
    title: "TRASLADO AEROPUERTO PRIVADO",
    desc: "Te esperamos al llegar. Servicio exclusivo y directo a tu hotel sin esperas.",
    image: "https://i.ibb.co/Z6q7TFQL/IMG-20240407-075055363-HDR.jpg",
    active: false
  },
  {
    icon: <MapPin className="w-8 h-8 md:w-10 md:h-10" />,
    title: "TRASLADO ATLETA + BICI A ACREDITACIÓN",
    desc: "Movilidad incluida para el atleta y su bicicleta hacia el check-in oficial.",
    image: "https://i.ibb.co/gZQtv1yQ/IMG-1582.jpg",
    active: false
  },
  {
    icon: <Wrench className="w-8 h-8 md:w-10 md:h-10" />,
    title: "ARMADO Y DESARMADO DE BICICLETA",
    desc: "Mecánicos profesionales dejan tu bicicleta lista para competir y la embalan al regreso.",
    image: "https://i.ibb.co/JFRCCP1W/IMG-20240406-123829263.jpg",
    active: false
  },
  {
    icon: <Utensils className="w-8 h-8 md:w-10 md:h-10" />,
    title: "COMIDAS EN HOTEL",
    desc: "Régimen de comidas diseñado específicamente para la nutrición del triatleta.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
    active: false
  },
  {
    icon: <Truck className="w-8 h-8 md:w-10 md:h-10" />,
    title: "TRASLADO DE BICI",
    desc: "Logística puerta a puerta CABA-San Juan en transporte especializado.",
    image: "https://i.ibb.co/spXjLyc0/IMG-20240406-081931068.jpg",
    active: true
  }
];

export const ValueProps: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="relative flex flex-col border border-gray-100 group transition-none"
            >
              {/* Top Text Block */}
              <div className={`p-6 pt-12 pb-8 min-h-[220px] md:min-h-[240px] flex flex-col justify-start relative z-10 transition-colors ${benefit.active ? 'bg-iron-red' : 'bg-iron-charcoal'}`}>
                <div className={`mb-5 ${benefit.active ? 'text-black' : 'text-white'}`}>
                  {benefit.icon}
                </div>
                <h3 className={`text-xl md:text-2xl font-condensed font-black uppercase mb-3 leading-tight tracking-tight ${benefit.active ? 'text-black' : 'text-white'}`}>
                  {benefit.title}
                </h3>
                <p className={`text-[10px] md:text-xs font-bold leading-relaxed uppercase tracking-wide ${benefit.active ? 'text-black' : 'text-gray-400'}`}>
                  {benefit.desc}
                </p>
              </div>

              {/* Bottom Image Block - Slightly More Visible */}
              <div className="relative h-[250px] md:h-[300px] bg-black overflow-hidden">
                 <img 
                    src={benefit.image} 
                    alt={benefit.title} 
                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] blur-[0.5px] opacity-100 md:opacity-85 contrast-[1.1] brightness-[0.85] md:brightness-[0.55] transition-none"
                 />
                 
                 {/* Intense Dark Gradients (Black Fade) - Lighter on Mobile */}
                 <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 md:from-black/70 md:to-black/80"></div>
                 <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10 md:from-black/30 md:to-black/30"></div>
                 
                 {/* Intermittent Point Marker */}
                 <div className="absolute bottom-4 left-4 flex items-center">
                    <div className={`w-2.5 h-2.5 rounded-full ${benefit.active ? 'bg-iron-red animate-pulse shadow-[0_0_12px_rgba(255,160,25,1)]' : 'bg-white/10'}`}></div>
                 </div>

                 {/* Subtle Corner Detail */}
                 <div className="absolute top-0 right-0 w-8 h-8 opacity-20">
                    <div className="absolute top-2 right-2 w-full h-px bg-white"></div>
                    <div className="absolute top-2 right-2 h-full w-px bg-white"></div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Watermark */}
        <div className="absolute bottom-6 left-0 w-full text-center pointer-events-none select-none overflow-hidden opacity-[0.02] -z-10">
           <span className="text-[12rem] md:text-[16rem] font-black text-black uppercase tracking-tighter whitespace-nowrap leading-none">
             PREMIUM LOGISTICS
           </span>
        </div>
      </div>
    </section>
  );
};