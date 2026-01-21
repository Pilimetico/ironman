import React from 'react';
import { MousePointerClick, FileText, CheckCircle, CreditCard } from 'lucide-react';

const steps = [
  {
    icon: <MousePointerClick className="w-8 h-8" />,
    number: "01",
    title: "Elegís tu Pack",
    desc: "Selecciona entre Sprint, Pro o Full según tus objetivos y presupuesto.",
    color: "bg-iron-red"
  },
  {
    icon: <FileText className="w-8 h-8" />,
    number: "02",
    title: "Briefing de Datos",
    desc: "Completas el formulario con tus requerimientos de logística y bici.",
    color: "bg-white"
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    number: "03",
    title: "Validación WNK",
    desc: "Nuestro equipo confirma disponibilidad de cupos y logística en 24hs.",
    color: "bg-white"
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    number: "04",
    title: "Clearance Final",
    desc: "Realizas el pago seguro y recibís tu itinerario detallado. Estás listo.",
    color: "bg-white"
  }
];

export const Process: React.FC = () => {
  return (
    <section className="py-32 bg-[#fcfcfc] relative overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-6xl md:text-8xl font-condensed font-black text-iron-charcoal uppercase leading-[0.8] mb-6">
              El Camino <br/>
              <span className="text-iron-red italic">a la meta.</span>
            </h2>
            <div className="h-2 w-32 bg-iron-charcoal mb-6"></div>
            <p className="text-xl font-bold text-gray-400 uppercase tracking-tighter max-w-md">
              Logística táctica diseñada para eliminar el estrés antes del disparo de salida.
            </p>
          </div>
          <div className="hidden lg:block text-right">
             <span className="text-[10rem] font-condensed font-black text-black/5 leading-none select-none">ROADMAP</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-4 border-iron-charcoal bg-iron-charcoal shadow-[20px_20px_0px_0px_rgba(255,160,25,1)]">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`relative group p-10 border-r-0 md:border-r-4 lg:border-r-4 last:border-r-0 border-b-4 lg:border-b-0 border-iron-charcoal transition-all duration-500 overflow-hidden ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              {/* Massive Outline Number */}
              <div className="absolute -top-6 -right-4 text-9xl font-condensed font-black text-black/[0.04] group-hover:text-iron-red/10 transition-colors duration-500 select-none">
                {step.number}
              </div>

              <div className="relative z-10">
                <div className={`w-16 h-16 ${idx === 0 ? 'bg-iron-red text-black' : 'bg-iron-charcoal text-white'} flex items-center justify-center mb-8 border-2 border-black group-hover:rotate-6 transition-transform`}>
                  {step.icon}
                </div>

                <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs font-black bg-iron-charcoal text-white px-2 py-0.5">FASE {step.number}</span>
                    <div className="h-px flex-grow bg-black/10"></div>
                </div>

                <h3 className="text-3xl font-condensed font-black text-iron-charcoal mb-4 uppercase leading-none group-hover:text-iron-red transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-gray-500 font-medium leading-tight text-sm mb-0">
                  {step.desc}
                </p>
              </div>

              {/* Hover Progress Bar */}
              <div className="absolute bottom-0 left-0 h-2 bg-iron-red w-0 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
            <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="User" />
                    </div>
                ))}
            </div>
            <p className="text-iron-charcoal font-bold font-condensed text-xl uppercase italic">
              <span className="text-iron-red">Más de 150 atletas</span> ya aseguraron su logística para el 70.3
            </p>
        </div>
      </div>
    </section>
  );
};