import React, { createContext, useContext, useState, useEffect } from 'react';

// Estructura inicial de datos (CMS)
const defaultContent = {
  colors: {
    primary: '#ffa019',
    dark: '#050505',
    charcoal: '#111111'
  },
  hero: {
    tag: "Travel Logistics by WANAKO",
    title1: "Ironman",
    title2: "70.3 San Juan",
    description: "Alojamiento, traslados y logística de bicicleta para atletas.",
    bgImage: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2670&auto=format&fit=crop"
  },
  logistics: {
    tag: "Logística Oficial",
    title1: "Traslado de",
    title2: "Bicicleta",
    description: "Servicio integral puerta a puerta CABA — San Juan. Tu bicicleta viaja en cajas profesionales y llega lista para el Check-in.",
    bgPattern: "https://www.transparenttextures.com/patterns/carbon-fibre.png",
    cardTitle: "Pack Traslado",
    price: "$300.000",
    currency: "ARS / Final",
    promoText: "¡Quedan pocos lugares! para esta tarifa promocional."
  }
};

interface ContentContextType {
  content: typeof defaultContent;
  isEditing: boolean;
  toggleEditing: () => void;
  updateText: (section: string, key: string, value: string) => void;
  updateImage: (section: string, key: string, value: string) => void;
  updateColor: (key: string, value: string) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState(defaultContent);
  const [isEditing, setIsEditing] = useState(false);

  // Efecto para actualizar variables CSS en tiempo real
  useEffect(() => {
    document.documentElement.style.setProperty('--color-iron-red', content.colors.primary);
    document.documentElement.style.setProperty('--color-iron-dark', content.colors.dark);
    document.documentElement.style.setProperty('--color-iron-charcoal', content.colors.charcoal);
  }, [content.colors]);

  // Agregar clase al body para estilos de edición
  useEffect(() => {
    if (isEditing) {
      document.body.classList.add('is-editing');
    } else {
      document.body.classList.remove('is-editing');
    }
  }, [isEditing]);

  const toggleEditing = () => setIsEditing(!isEditing);

  const updateText = (section: string, key: string, value: string) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const updateImage = (section: string, key: string, value: string) => {
    const newValue = prompt("Ingresa la nueva URL de la imagen:", value);
    if (newValue) {
      setContent(prev => ({
        ...prev,
        [section]: {
          ...prev[section as keyof typeof prev],
          [key]: newValue
        }
      }));
    }
  };

  const updateColor = (key: string, value: string) => {
    setContent(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [key]: value
      }
    }));
  };

  return (
    <ContentContext.Provider value={{ content, isEditing, toggleEditing, updateText, updateImage, updateColor }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used within a ContentProvider");
  return context;
};