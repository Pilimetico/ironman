import React from 'react';
import { Check, Star, ArrowRight, Shield } from 'lucide-react';
import { PackageItem } from '../types';
import { Button } from './ui/Button';

interface Props {
  pkg: PackageItem;
  onSelect: (pkgName: string) => void;
}

export const PackageCard: React.FC<Props> = ({ pkg, onSelect }) => {
  const isRecommended = pkg.isRecommended;

  return (
    <div className={`relative flex flex-col h-full transition-all duration-300 group
      ${isRecommended 
        ? 'bg-iron-charcoal transform lg:-translate-y-4 lg:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] z-20 border-2 border-iron-red' 
        : 'bg-black border border-gray-800 hover:border-gray-600 shadow-xl'
      }
    `}>
      
      {/* Badge for Recommended */}
      {isRecommended && (
        <div className="absolute -top-5 left-0 right-0 flex justify-center z-30">
          <div className="bg-iron-red text-white py-1.5 px-6 shadow-lg transform -skew-x-12">
            <span className="font-condensed font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transform skew-x-12">
              <Star className="w-4 h-4 fill-white" />
              Opción Recomendada
            </span>
          </div>
        </div>
      )}

      {/* Header Image Area with Improved Image Visibility */}
      <div className="relative h-28 overflow-hidden border-b border-white/10">
         <img 
            src={pkg.headerImage} 
            alt={pkg.title} 
            className={`absolute inset-0 w-full h-full object-cover ${pkg.imagePosition || 'object-center'} filter grayscale contrast-125 opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 ease-in-out`}
         />
         {/* Gradient overlay for readability */}
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
         
         <div className="absolute bottom-4 left-6 z-10">
            <h3 className="text-3xl font-condensed font-black text-white uppercase leading-none tracking-wide italic drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {pkg.title}
            </h3>
         </div>
      </div>

      <div className="p-6 lg:p-8 flex-grow flex flex-col">
        
        {/* Nights & Ideal For */}
        <div className="flex justify-between items-end mb-6 border-b border-gray-800 pb-6">
            <div>
                <span className="block text-gray-500 text-[10px] font-mono uppercase mb-1">Duración</span>
                <span className="text-4xl font-condensed font-bold text-white">{pkg.nights} <span className="text-lg text-gray-400 font-normal">Noches</span></span>
            </div>
            {isRecommended && (
                 <div className="text-right">
                     <div className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                        <Shield className="w-3 h-3" />
                        Seguro Incluido
                     </div>
                 </div>
            )}
        </div>

        {/* Pricing Block */}
        <div className="mb-8">
            <p className="text-gray-400 text-xs uppercase font-bold tracking-widest mb-1">Precio Desde</p>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl lg:text-5xl font-condensed font-black text-white">{pkg.priceFrom}</span>
                <span className="text-gray-500 text-xs font-medium">/ persona</span>
            </div>
            <p className="text-iron-red text-xs font-bold mt-2 uppercase">{pkg.idealFor}</p>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-8 flex-grow">
            <p className="text-white font-bold text-sm uppercase border-l-2 border-iron-red pl-2">Incluye:</p>
            <ul className="space-y-3">
                {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start group/item">
                        <div className={`mr-3 mt-0.5 p-0.5 rounded-full ${isRecommended ? 'bg-iron-red text-white' : 'bg-gray-800 text-gray-400 group-hover/item:text-white transition-colors'}`}>
                            <Check className="w-3 h-3" />
                        </div>
                        <span className="text-sm text-gray-300 font-medium leading-tight group-hover/item:text-white transition-colors">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* CTA Button */}
        <div className="mt-auto pt-6 border-t border-gray-800">
            <Button 
            variant={isRecommended ? 'primary' : 'outline'} 
            fullWidth 
            onClick={() => onSelect(pkg.title)}
            className="w-full text-lg shadow-lg"
            >
            QUIERO ESTE <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            {isRecommended && (
                <p className="text-center text-[10px] text-white font-bold mt-3 animate-pulse">
                    🔥 12 personas están viendo este paquete
                </p>
            )}
        </div>

      </div>
    </div>
  );
};