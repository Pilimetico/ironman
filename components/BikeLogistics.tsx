import React from 'react';
import { ShieldCheck, Truck, Package, Clock, ArrowUpRight } from 'lucide-react';

export const BikeLogistics: React.FC = () => {
  return (
    <section id="logistica" className="py-24 bg-iron-charcoal relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/2">
             <h2 className="text-6xl md:text-8xl font-condensed font-black uppercase mb-8 leading-[0.85] text-white">
               Bike<br/>Logistics<span className="text-iron-red">.</span>
             </h2>
             
             <p className="text-gray-400 text-xl font-condensed font-medium uppercase tracking-wide border-l-4 border-white pl-6 mb-12">
               Your bike travels safely. We’ve done this before.
             </p>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-800 border border-gray-800">
                {[
                  { icon: Truck, title: "Transporte", desc: "Logística terrestre." },
                  { icon: Package, title: "Embalaje", desc: "Protección pro." },
                  { icon: ShieldCheck, title: "Seguro", desc: "Cobertura total." },
                  { icon: Clock, title: "Timing", desc: "Sincronizado." }
                ].map((item, idx) => (
                   <div key={idx} className="bg-black p-6 hover:bg-gray-900 transition-colors group">
                      <div className="flex justify-between items-start mb-4">
                        <item.icon className="w-6 h-6 text-white group-hover:text-iron-red transition-colors" />
                        <ArrowUpRight className="w-4 h-4 text-gray-700" />
                      </div>
                      <h4 className="font-condensed font-bold text-xl uppercase text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-gray-500 font-mono uppercase">{item.desc}</p>
                   </div>
                ))}
             </div>
          </div>

          <div className="lg:w-1/2 relative flex items-center justify-center">
             {/* Stylized Image Frame */}
             <div className="relative w-full aspect-square border-2 border-white/20 p-4">
                 <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-iron-red -mt-1 -ml-1"></div>
                 <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-iron-red -mb-1 -mr-1"></div>
                 
                 <img 
                    src="https://i.ibb.co/6JbG96md/70-3-San-Juan-bike-course-jpg.webp" 
                    alt="Ironman San Juan Bike Course" 
                    className="w-full h-full object-cover grayscale contrast-110 brightness-90 filter"
                 />
                 
                 {/* Floating Image Detail - Simplified with no text/hover */}
                 <div className="absolute -bottom-6 -left-6 w-48 h-32 md:w-64 md:h-44 bg-iron-red p-1 shadow-2xl transform -rotate-3 hidden sm:block">
                    <div className="w-full h-full overflow-hidden relative">
                        <img 
                            src="https://i.ibb.co/6JbG96md/70-3-San-Juan-bike-course-jpg.webp" 
                            className="w-full h-full object-cover saturate-[1.5]" 
                            alt="Course Preview Small"
                        />
                    </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};