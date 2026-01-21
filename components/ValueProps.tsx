import React, { useState, useEffect } from 'react';
import { BedDouble, Plane, Bike, CalendarCheck, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    icon: <BedDouble className="w-8 h-8 md:w-10 md:h-10" />,
    title: "ALOJAMIENTO ESTRATÉGICO",
    desc: "Hoteles seleccionados a metros del parque cerrado para máximo descanso.",
    image: "https://i.ibb.co/v4ST2PKL/518276534.jpg",
    active: true
  },
  {
    icon: <Plane className="w-8 h-8 md:w-10 md:h-10" />,
    title: "TRASLADOS IN/OUT",
    desc: "Coordinación total desde tu llegada. Olvida el estrés del equipaje.",
    image: "https://i.ibb.co/pBQL1wmq/carro.jpg",
    active: false
  },
  {
    icon: <CalendarCheck className="w-8 h-8 md:w-10 md:h-10" />,
    title: "DÍA DE CARRERA",
    desc: "Logística resuelta de punta a punta. Solo concéntrate en la meta.",
    image: "https://i.ibb.co/XftkKNwD/silueta-hombre-joven-fitness-correr-sunrise-1150-14615.avif",
    active: false
  },
  {
    icon: <Bike className="w-8 h-8 md:w-10 md:h-10" />,
    title: "LOGÍSTICA DE BICI",
    desc: "Traslado seguro en cajas pro y mecánica especializada en destino.",
    image: "https://i.ibb.co/d0hQmFB8/D-NQ-957514-MLA70747472152-072023-OO.jpg",
    active: false
  },
  {
    icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />,
    title: "ASISTENCIA 24/7",
    desc: "Staff bilingüe y soporte personalizado durante toda la Race-week.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    active: false
  }
];

const TimeBox = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-white text-black border-[3px] border-black w-14 sm:w-20 md:w-24 h-14 sm:h-20 md:h-24 flex items-center justify-center relative shadow-[4px_4px_0px_0px_rgba(255,160,25,1)]">
      <span className="text-3xl sm:text-5xl md:text-6xl font-condensed font-black tabular-nums tracking-tighter leading-none">
        {value.toString().padStart(2, '0')}
      </span>
    </div>
    <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] text-black mt-3 md:mt-4 font-black">{label}</span>
  </div>
);

const Separator = () => (
  <div className="text-black text-3xl md:text-4xl font-black pb-8 md:pb-10">:</div>
);

export const ValueProps: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const now = new Date();
    let targetYear = now.getFullYear();
    if (now.getMonth() > 10) targetYear += 1;
    const targetDate = new Date(targetYear, 10, 3, 7, 0, 0).getTime(); 

    const interval = setInterval(() => {
      const currentTime = new Date().getTime();
      const distance = targetDate - currentTime;
      if (distance < 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 md:py-32 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6">
        
        {/* Countdown Section */}
        <div className="flex flex-col items-center justify-center mb-24 md:mb-32">
           <div className="flex items-center gap-6 mb-10 w-full justify-center text-center">
                <div className="hidden md:block h-0.5 w-12 bg-iron-red"></div>
                <h2 className="text-black font-condensed text-2xl md:text-4xl uppercase tracking-[0.2em] font-black italic">The Road to San Juan</h2>
                <div className="hidden md:block h-0.5 w-12 bg-iron-red"></div>
           </div>
           
           <div className="flex items-center gap-2 sm:gap-6 md:gap-10 bg-gray-50/50 p-6 md:p-10 border border-black/5 relative backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-iron-red"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-iron-red"></div>
              
              <TimeBox value={timeLeft.days} label="Días" />
              <Separator />
              <TimeBox value={timeLeft.hours} label="Horas" />
              <Separator />
              <TimeBox value={timeLeft.minutes} label="Mins" />
              <Separator />
              <TimeBox value={timeLeft.seconds} label="Segs" />
           </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="relative flex flex-col border border-gray-100 group transition-none"
            >
              {/* Top Text Block */}
              <div className={`p-6 pt-12 pb-8 min-h-[220px] md:min-h-[240px] flex flex-col justify-start relative z-10 transition-colors ${benefit.active ? 'bg-iron-red' : 'bg-iron-charcoal'}`}>
                <div className="mb-5 text-white">
                  {benefit.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-condensed font-black uppercase mb-3 text-white leading-tight tracking-tight">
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
                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] blur-[0.5px] opacity-85 contrast-[1.1] brightness-[0.55] transition-none"
                 />
                 
                 {/* Intense Dark Gradients (Black Fade) */}
                 <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80"></div>
                 <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
                 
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