import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

const faqData: FaqItem[] = [
  {
    question: "Puedo Viajar con acompañante?",
    answer: "Claro que si! Contanos cuantos y edades así podemos darte las mejores opciones."
  },
  {
    question: "Tienen actividades extra a la carrera como bodegas, excursiones?",
    answer: "Si! nos encanta mostrar nuestros lugares. Contanos tus ideas y lo armamos."
  },
  {
    question: "Alquila Bicis?",
    answer: "Por el momento no alquilamos."
  },
  {
    question: "Formas de Pago?",
    answer: "Transferencia, tarjeta, criptos. Consultar."
  },
  {
    question: "Políticas de cancelación?",
    answer: "Detallada en el contrato de adhesión al momento de reservar."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-condensed font-black text-center text-iron-dark mb-12 uppercase leading-none">
          Preguntas <span className="text-iron-red">Frecuentes</span>
        </h2>
        
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border-2 border-iron-charcoal overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <button
                className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 text-left transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-iron-charcoal pr-4 uppercase font-condensed text-xl leading-tight">{item.question}</span>
                {openIndex === index ? (
                  <Minus className="w-6 h-6 text-iron-red flex-shrink-0" />
                ) : (
                  <Plus className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="p-6 bg-gray-50 border-t-2 border-iron-charcoal text-gray-700 text-base leading-relaxed font-medium">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};