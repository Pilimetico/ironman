import React from 'react';
import { Quote, Award, Users, MapPin, Phone } from 'lucide-react';

export const Trust: React.FC = () => {
  return (
    <section id="experiencia" className="py-24 relative overflow-hidden bg-iron-dark border-t border-white/5">
      {/* Background Image with Blur and Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2670&auto=format&fit=crop" 
          alt="Athletes Running" 
          className="w-full h-full object-cover grayscale opacity-40 blur-md scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-iron-dark via-iron-dark/80 to-iron-dark"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-condensed font-black text-white uppercase mb-12 leading-[0.85] italic">
              Por qué viajar <br/><span className="text-iron-red">con nosotros</span>
            </h2>
            
            <div className="grid grid-cols-1 gap-4">
                 <div className="flex gap-5 items-start p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-iron-red transition-all group">
                    <div className="bg-iron-red/10 p-3 rounded group-hover:bg-iron-red transition-colors">
                        <Award className="w-6 h-6 text-iron-red group-hover:text-black transition-colors flex-shrink-0" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl uppercase font-condensed text-white tracking-wide">Especialistas en viajes Ironman</h4>
                        <p className="text-gray-400 text-sm mt-1 font-medium">Nuestra trayectoria garantiza tu tranquilidad.</p>
                    </div>
                 </div>
                 
                 <div className="flex gap-5 items-start p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-iron-red transition-all group">
                    <div className="bg-iron-red/10 p-3 rounded group-hover:bg-iron-red transition-colors">
                        <Users className="w-6 h-6 text-iron-red group-hover:text-black transition-colors flex-shrink-0" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl uppercase font-condensed text-white tracking-wide">Experiencia real con atletas</h4>
                        <p className="text-gray-400 text-sm mt-1 font-medium">Entendemos tus necesidades porque estamos ahí.</p>
                    </div>
                 </div>
                 
                 <div className="flex gap-5 items-start p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-iron-red transition-all group">
                    <div className="bg-iron-red/10 p-3 rounded group-hover:bg-iron-red transition-colors">
                        <MapPin className="w-6 h-6 text-iron-red group-hover:text-black transition-colors flex-shrink-0" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl uppercase font-condensed text-white tracking-wide">Soporte local en San Juan</h4>
                        <p className="text-gray-400 text-sm mt-1 font-medium">Conocimiento profundo del terreno y logística local.</p>
                    </div>
                 </div>
                 
                 <div className="flex gap-5 items-start p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-iron-red transition-all group">
                    <div className="bg-iron-red/10 p-3 rounded group-hover:bg-iron-red transition-colors">
                        <Phone className="w-6 h-6 text-iron-red group-hover:text-black transition-colors flex-shrink-0" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl uppercase font-condensed text-white tracking-wide">Atención personalizada 24/7</h4>
                        <p className="text-gray-400 text-sm mt-1 font-medium">Nunca estarás solo durante la Race-Week.</p>
                    </div>
                 </div>
            </div>
          </div>

          <div className="relative mt-10 lg:mt-0">
             {/* Decorative element */}
             <div className="absolute -top-10 -right-10 w-32 h-32 border-t-2 border-r-2 border-iron-red/30 hidden lg:block"></div>
             
             <div className="relative bg-iron-red p-12 text-black shadow-2xl transform hover:rotate-1 transition-transform duration-500">
                 <Quote className="w-20 h-20 text-black mb-8 opacity-10 absolute top-4 right-4" />
                 <div className="relative z-10">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6 font-condensed uppercase italic leading-[0.9] tracking-tighter">
                      "Enfócate en la meta, <br/>nosotros nos encargamos del resto."
                    </h3>
                    <p className="text-black/80 text-lg font-bold leading-relaxed font-sans">
                        WANAKO nace para resolver la logística compleja de los deportistas de alto rendimiento, eliminando el estrés del viaje.
                    </p>
                    <div className="mt-10 flex items-center gap-4 border-t border-black/10 pt-8">
                        <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center font-black text-iron-red italic text-sm shadow-xl">WNK</div>
                        <div>
                            <p className="font-black uppercase text-base tracking-widest">Equipo WANAKO</p>
                            <p className="text-xs text-black/60 uppercase font-bold tracking-widest">Travel & Sports Specialist</p>
                        </div>
                    </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 opacity-[0.03] select-none pointer-events-none">
        <span className="text-[25rem] font-black uppercase leading-none transform translate-y-1/2">TRUST</span>
      </div>
    </section>
  );
};