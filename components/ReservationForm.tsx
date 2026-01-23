import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Send, ShieldCheck, CheckCircle, Calendar, Users, Home } from 'lucide-react';

export const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    package: 'Pro',
    checkinDate: '',
    peopleCount: '1',
    roomCount: '1',
    comments: '',
    // Extras checkboxes
    extraTransferPrivate: false,
    extraTransferShared: false,
    extraTransferAccreditation: false,
    extraTransferStart: false,
    extraBikeTransport: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    // Handle checkboxes specifically
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct Extras String
    const extras = [];
    if (formData.extraTransferPrivate) extras.push("Traslado Aeropuerto Privado");
    if (formData.extraTransferShared) extras.push("Traslado Aeropuerto Compartido");
    if (formData.extraTransferAccreditation) extras.push("Traslado Acreditación");
    if (formData.extraTransferStart) extras.push("Traslado Largada");
    if (formData.extraBikeTransport) extras.push("Traslado Bici CABA");

    const extrasString = extras.length > 0 ? extras.join(', ') : 'Ninguno';

    // Construct WhatsApp message
    const phoneNumber = "14434687891";
    const message = `*Nueva Consulta - Ironman 70.3 San Juan*
----------------------------------
*Atleta:* ${formData.name}
*Email:* ${formData.email}
*País:* ${formData.country}
----------------------------------
*DETALLES DEL VIAJE*
*Paquete:* ${formData.package}
*Fecha Ingreso:* ${formData.checkinDate || 'A definir'}
*Pasajeros:* ${formData.peopleCount}
*Habitaciones:* ${formData.roomCount}
----------------------------------
*SERVICIOS ADICIONALES*
${extrasString}
----------------------------------
*Comentarios:* ${formData.comments || 'Sin comentarios'}
`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Direct redirect for better mobile compatibility (Safari blocks async window.open)
    window.location.href = whatsappUrl;
    
    // Update state to show success screen in case they navigate back
    setSubmitted(true);
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <section id="reserva" className="py-24 bg-iron-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-green-900/10"></div>
        <div className="container mx-auto px-4 max-w-xl relative z-10">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow animate-bounce-slow">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-5xl font-condensed font-black mb-4 uppercase italic">¡Solicitud Generada!</h2>
          <p className="text-xl text-gray-300 mb-8 font-light">
             Te hemos redirigido a WhatsApp para finalizar.
          </p>
          <Button variant="primary" onClick={() => setSubmitted(false)}>
             Nueva Consulta
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="reserva" className="py-24 bg-iron-dark text-white relative">
      <div className="container mx-auto px-4">
        
        <div className="max-w-5xl mx-auto bg-white rounded shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Sidebar Info */}
          <div className="md:w-2/5 bg-iron-red p-10 text-white relative overflow-hidden flex flex-col justify-between">
             {/* Texture overlay */}
             <div className="absolute inset-0 bg-mesh opacity-20"></div>
             
             <div className="relative z-10">
                <div className="mb-8">
                  <img 
                    src="https://i.ibb.co/bq14bBZ/Captura-de-pantalla-2025-07-31-130943-2-1.webp" 
                    alt="WANAKO" 
                    className="h-16 w-auto brightness-0 invert" 
                  />
                </div>
                <span className="bg-black/20 text-xs font-bold uppercase tracking-widest px-2 py-1 mb-4 inline-block">Paso Final</span>
                <h3 className="text-4xl font-condensed font-black uppercase mb-4 leading-[0.9]">Formulario de Reserva / Pre-inscripción</h3>
                <p className="text-white/80 mb-6 font-medium text-lg italic">
                    "Tu meta es nuestro compromiso."
                </p>
             </div>
             <div className="relative z-10 mt-10 md:mt-0 bg-black/20 p-4 rounded backdrop-blur-sm">
               <div className="flex items-center gap-3 opacity-90 text-sm font-medium">
                  <ShieldCheck className="w-5 h-5" />
                  <span>Garantía de disponibilidad sujeta a confirmación.</span>
               </div>
            </div>
          </div>

          {/* Form - Padding Reduced on Mobile */}
          <div className="md:w-3/5 p-4 md:p-8 lg:p-12 bg-white text-gray-800">
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                <h4 className="font-condensed font-bold text-2xl uppercase text-iron-charcoal">Datos del Viaje</h4>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre y Apellido</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-base md:text-lg placeholder-gray-300"
                    placeholder="Ej: Juan Pérez"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-base md:text-lg placeholder-gray-300"
                    placeholder="juan@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">País</label>
                  <input 
                    type="text" 
                    name="country" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-base md:text-lg"
                    placeholder="Ej: Argentina"
                    value={formData.country}
                    onChange={handleChange}
                  />
              </div>

              {/* Package & Dates Section */}
              <div className="bg-gray-50 p-4 md:p-6 rounded-lg space-y-6 border border-gray-100 mt-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-iron-charcoal uppercase tracking-wider">Paquete elegido</label>
                    <select 
                        name="package" 
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-bold text-iron-charcoal text-base md:text-lg"
                        value={formData.package}
                        onChange={handleChange}
                    >
                        <option value="Sprint">Paquete Sprint - 3 Noches</option>
                        <option value="Pro">Paquete Pro Experience - 5 Noches (Recomendado)</option>
                        <option value="Full">Paquete Full Week - 6 Noches</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 min-w-0">
                         <label className="flex items-center gap-2 text-xs font-bold text-iron-charcoal uppercase tracking-wider">
                            <Calendar className="w-3 h-3 text-iron-red" /> Fecha Ingreso
                         </label>
                         <input 
                            type="date" 
                            name="checkinDate" 
                            className="w-full max-w-full px-3 md:px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium text-gray-700 text-base md:text-lg appearance-none"
                            value={formData.checkinDate}
                            onChange={handleChange}
                         />
                      </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-xs font-bold text-iron-charcoal uppercase tracking-wider">
                             <Users className="w-3 h-3 text-iron-red" /> Personas
                        </label>
                        <input 
                            type="number" 
                            min="1"
                            name="peopleCount" 
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium text-base md:text-lg"
                            value={formData.peopleCount}
                            onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-xs font-bold text-iron-charcoal uppercase tracking-wider">
                            <Home className="w-3 h-3 text-iron-red" /> Habitaciones
                        </label>
                        <input 
                            type="number" 
                            min="1"
                            name="roomCount" 
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium text-base md:text-lg"
                            value={formData.roomCount}
                            onChange={handleChange}
                        />
                      </div>
                  </div>
              </div>

              {/* Checkboxes Section */}
              <div className="pt-2">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Servicios Adicionales de Interés</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="extraTransferPrivate" checked={formData.extraTransferPrivate} onChange={handleChange} className="w-4 h-4 accent-iron-red rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">Traslado aeropuerto privado</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="extraTransferShared" checked={formData.extraTransferShared} onChange={handleChange} className="w-4 h-4 accent-iron-red rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">Traslado aeropuerto compartido</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="extraTransferAccreditation" checked={formData.extraTransferAccreditation} onChange={handleChange} className="w-4 h-4 accent-iron-red rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">Traslado acreditación</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="extraTransferStart" checked={formData.extraTransferStart} onChange={handleChange} className="w-4 h-4 accent-iron-red rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">Traslado largada</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" name="extraBikeTransport" checked={formData.extraBikeTransport} onChange={handleChange} className="w-4 h-4 accent-iron-red rounded border-gray-300" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-black">Traslado Bici CABA</span>
                    </label>
                 </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Comentarios / Dudas</label>
                <textarea 
                  name="comments" 
                  rows={2} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium text-base md:text-lg"
                  placeholder="Ej: Requerimientos dietarios, horarios de vuelo, etc."
                  value={formData.comments}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="pt-6">
                <Button type="submit" fullWidth size="md" disabled={isSubmitting} className="shadow-lg">
                  {isSubmitting ? 'Procesando...' : (
                    <>RESERVAR / PRE-INSCRIBIRME <Send className="w-5 h-5 ml-2" /></>
                  )}
                </Button>
                <p className="text-xs text-center text-gray-400 mt-4 font-medium uppercase tracking-wide">
                    Al hacer clic, serás redirigido a WhatsApp para finalizar tu solicitud.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};