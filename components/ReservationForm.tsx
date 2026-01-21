import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Send, ShieldCheck, CheckCircle } from 'lucide-react';

export const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    package: 'Pro',
    hasBike: 'yes',
    comments: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct WhatsApp message
    const phoneNumber = "14434687891";
    const message = `*Inscripción a Ironman 70.3 San Juan*
----------------------------------
*Nombre:* ${formData.name}
*Email:* ${formData.email}
*País:* ${formData.country}
*Paquete:* ${formData.package}
*Bicicleta:* ${formData.hasBike === 'yes' ? 'Sí, necesita logística' : 'No'}
*Comentarios:* ${formData.comments || 'Sin comentarios'}
----------------------------------
Solicito disponibilidad y próximos pasos para mi viaje.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setSubmitted(true);
      setIsSubmitting(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <section id="reserva" className="py-24 bg-iron-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-green-900/10"></div>
        <div className="container mx-auto px-4 max-w-xl relative z-10">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-glow animate-bounce-slow">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-5xl font-condensed font-black mb-4 uppercase italic">¡Redirigiendo a WhatsApp!</h2>
          <p className="text-xl text-gray-300 mb-8 font-light">
             Si no se abre automáticamente, haz clic en el botón de abajo.
          </p>
          <Button variant="primary" onClick={() => setSubmitted(false)}>
             Volver al Formulario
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

          {/* Form */}
          <div className="md:w-3/5 p-8 lg:p-12 bg-white text-gray-800">
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                <h4 className="font-condensed font-bold text-2xl uppercase text-iron-charcoal">Datos del Atleta</h4>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre y Apellido</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-lg placeholder-gray-300"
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
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-lg placeholder-gray-300"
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
                    className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-200 focus:border-iron-red outline-none transition-colors font-medium text-lg"
                    placeholder="Ej: Argentina"
                    value={formData.country}
                    onChange={handleChange}
                  />
              </div>

              <div className="bg-gray-50 p-6 rounded-lg space-y-6 border border-gray-100 mt-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-iron-charcoal uppercase tracking-wider">Paquete elegido</label>
                    <select 
                        name="package" 
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-bold text-iron-charcoal"
                        value={formData.package}
                        onChange={handleChange}
                    >
                        <option value="Sprint">Paquete Sprint - 3 Noches</option>
                        <option value="Pro">Paquete Pro Experience - 5 Noches (Recomendado)</option>
                        <option value="Full">Paquete Full Week - 6 Noches</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-iron-charcoal uppercase tracking-wider">¿Viaja con bicicleta?</label>
                    <select 
                        name="hasBike" 
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium"
                        value={formData.hasBike}
                        onChange={handleChange}
                    >
                        <option value="yes">Sí, necesito logística</option>
                        <option value="no">No</option>
                    </select>
                  </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Comentarios</label>
                <textarea 
                  name="comments" 
                  rows={2} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:border-iron-red outline-none transition-all font-medium"
                  placeholder="Ej: Requerimientos especiales, acompañantes, etc."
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