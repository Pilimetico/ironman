import React from 'react';
import { X, Palette, Save } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Button } from './ui/Button';

export const EditorPanel: React.FC = () => {
  const { isEditing, toggleEditing, content, updateColor } = useContent();

  if (!isEditing) return null;

  return (
    <div className="fixed top-24 right-4 z-[9999] bg-white text-black p-6 rounded-lg shadow-2xl border-2 border-iron-red w-80 animate-slide-up">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-condensed font-black uppercase text-xl flex items-center gap-2">
          <Palette className="w-5 h-5 text-iron-red" /> Editor Global
        </h3>
        <button onClick={toggleEditing} className="text-gray-400 hover:text-red-500">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Colores del Sitio</p>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold">Color Primario</label>
          <input 
            type="color" 
            value={content.colors.primary} 
            onChange={(e) => updateColor('primary', e.target.value)}
            className="w-10 h-10 rounded border-none cursor-pointer"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold">Fondo Oscuro</label>
          <input 
            type="color" 
            value={content.colors.dark} 
            onChange={(e) => updateColor('dark', e.target.value)}
            className="w-10 h-10 rounded border-none cursor-pointer"
          />
        </div>

         <div className="flex items-center justify-between">
          <label className="text-sm font-bold">Gris Carbón</label>
          <input 
            type="color" 
            value={content.colors.charcoal} 
            onChange={(e) => updateColor('charcoal', e.target.value)}
            className="w-10 h-10 rounded border-none cursor-pointer"
          />
        </div>
      </div>

      <div className="bg-gray-100 p-3 rounded text-xs text-gray-600 mb-4">
        <strong>Tip:</strong> Haz clic en cualquier texto o imagen de la página para editar su contenido directamente.
      </div>

      <Button onClick={toggleEditing} fullWidth size="sm" variant="primary">
        <Save className="w-4 h-4 mr-2" /> Guardar y Salir
      </Button>
    </div>
  );
};