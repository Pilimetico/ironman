import React from 'react';
import { Calendar, Truck, PackageCheck, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';
import { Button } from './ui/Button';

export const BikeLogistics: React.FC = () => {
  const handleReservation = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSdUcFzxWouT30CkI09iRx-NXmt36EPUnB_JCX84yNJ11xP1Dw/viewform?usp=publish-editor', '_blank');
  };

  return (
    <section id="logistica" className="py-24 bg-iron-charcoal relative overflow-hidden text-white border-t border-white/5">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      {/* Red Glow Effect */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-iron-red/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* LEFT CONTENT: INFO & TIMELINE */}
          <div className="lg:w-2/3">
             <div className="mb-12">
                <div className="inline-flex items-center gap-2 text-iron-red font-mono text-xs uppercase tracking-[0.2em] font-bold mb-4 border border-iron-red/30 px-3 py-1 bg-iron-red/5 rounded">
                    <Truck className="w-4 h-4" /> 
                    <span>Logística Oficial</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-condensed font-black uppercase leading-[0.9] mb-6">
                  Traslado de <br/>
                  <span className="text-white">Bicicleta</span>
                </h2>
                <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-2xl">
                  Servicio integral puerta a puerta CABA — San Juan. Tu bicicleta viaja en cajas profesionales y llega lista para el Check-in.
                </p>
             </div>

             {/* TIMELINE SECTION */}
             <div className="bg-white/5 border border-white/10 rounded-xl p-8 mb-8 backdrop-blur-sm">
                <h3 className="text-2xl font-condensed font-black uppercase text-white mb-8 flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-iron-red" /> Cronograma de Entregas
                </h3>
                
                <div className="relative border-l-2 border-gray-700 ml-3 space-y-10 pl-8 pb-2">
                    {/* Item 1 */}
                    <div className="relative group">
                        <div className="absolute -left-[41px] top-1 w-6 h-6 bg-iron-charcoal border-4 border-iron-red rounded-full group-hover:scale-110 transition-transform"></div>
                        <h4 className="text-xl font-bold uppercase text-white mb-1">Entrega en CABA</h4>
                        <p className="text-iron-red font-bold uppercase text-sm mb-2">Lunes 22 y Martes 23 de Marzo</p>
                        <p className="text-gray-400 text-sm">
                            Recepción de bicicletas, revisión técnica conjunta (5 min) y embalaje profesional.
                        </p>
                    </div>

                    {/* Item 2 */}
                    <div className="relative group">
                        <div className="absolute -left-[41px] top-1 w-6 h-6 bg-iron-charcoal border-4 border-white rounded-full group-hover:border-iron-red transition-colors"></div>
                        <h4 className="text-xl font-bold uppercase text-white mb-1">Entrega en San Juan</h4>
                        <p className="text-gray-300 font-bold uppercase text-sm mb-2">Lista para competir</p>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="flex items-start gap-2">
                                <span className="text-iron-red mt-1">●</span>
                                <span><strong>Viernes 27:</strong> Entrega en la Expo oficial.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-iron-red mt-1">●</span>
                                <span><strong>Sábado 28:</strong> Entrega directa en Dique Punta Negra para Bike Check-in.</span>
                            </li>
                        </ul>
                    </div>

                    {/* Item 3 */}
                    <div className="relative group">
                        <div className="absolute -left-[41px] top-1 w-6 h-6 bg-iron-charcoal border-4 border-gray-600 rounded-full"></div>
                        <h4 className="text-xl font-bold uppercase text-white mb-1">Regreso a CABA</h4>
                        <p className="text-gray-500 font-bold uppercase text-sm mb-2">Post-Carrera</p>
                        <p className="text-gray-400 text-sm">
                            Retiro posterior al evento. Fechas confirmadas en coordinación con la logística del evento.
                        </p>
                    </div>
                </div>
             </div>

             {/* FEATURES GRID */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="p-6 bg-black/40 border border-white/5 hover:border-iron-red/50 transition-colors">
                    <PackageCheck className="w-8 h-8 text-iron-red mb-4" />
                    <h5 className="font-bold uppercase text-white mb-2">Revisión y Embalaje</h5>
                    <p className="text-sm text-gray-400">Cajas de exportación reforzadas y protección profesional. Check-list de estado al recibir.</p>
                 </div>
                 <div className="p-6 bg-black/40 border border-white/5 hover:border-iron-red/50 transition-colors">
                    <ShieldCheck className="w-8 h-8 text-iron-red mb-4" />
                    <h5 className="font-bold uppercase text-white mb-2">Seguimiento GPS</h5>
                    <p className="text-sm text-gray-400">Viaje monitoreado con GPS SPOT 3 durante todo el trayecto terrestre.</p>
                 </div>
             </div>
          </div>

          {/* RIGHT CONTENT: PRICING CARD */}
          <div className="lg:w-1/3">
             <div className="sticky top-24">
                <div className="bg-white text-iron-charcoal p-1 shadow-2xl">
                    <div className="border border-gray-200 flex flex-col items-center text-center relative overflow-hidden bg-white">
                        
                        {/* Corner Ribbon */}
                        <div className="absolute top-0 right-0 -mt-2 -mr-2 w-24 h-24 overflow-hidden z-20">
                            <div className="absolute top-0 right-0 bg-iron-red text-white text-xs font-bold py-1 px-8 transform rotate-45 translate-x-4 translate-y-6 shadow-md">
                                LIMITED
                            </div>
                        </div>

                        {/* Top Content */}
                        <div className="p-8 w-full flex flex-col items-center relative z-10">
                            <h3 className="text-3xl font-condensed font-black uppercase mb-6">Pack Traslado</h3>

                            <div className="mb-6 w-full border-b border-gray-100 pb-6">
                                <div className="flex flex-col items-center justify-center text-iron-charcoal">
                                    <span className="text-6xl md:text-7xl font-condensed font-black tracking-tighter leading-none">$300.000</span>
                                    <span className="text-[10px] font-bold uppercase text-gray-400 tracking-[0.2em] mt-2">ARS / Final</span>
                                </div>
                            </div>

                            <div className="w-full bg-orange-50 p-3 mb-6 rounded border border-orange-100 flex items-center gap-3 text-left">
                                <AlertTriangle className="w-5 h-5 text-iron-red flex-shrink-0" />
                                <p className="text-xs text-black font-medium leading-tight">
                                     ¡Quedan pocos lugares! para esta tarifa promocional.
                                </p>
                            </div>

                            <Button 
                                onClick={handleReservation} 
                                fullWidth 
                                variant="primary" 
                                size="md" 
                                className="w-full shadow-xl hover:translate-y-[-2px] md:text-xl md:py-5"
                            >
                                QUIERO EL TRASLADO <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                            
                            <p className="mt-4 text-xs font-medium text-gray-500 italic">
                                Completa el formulario para asegurar tu lugar y nos comunicaremos con vos.
                            </p>
                        </div>

                    </div>
                </div>
                
                <p className="text-center text-gray-400 text-[10px] uppercase font-bold tracking-wide mt-6 leading-relaxed max-w-xs mx-auto">
                    El detalle exacto de fechas, horarios y puntos de entrega se informa en la confirmación.
                </p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};