import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  size = 'md',
  className = '',
  ...props 
}) => {
  // Brutalist rectangular style, no skews, heavy borders
  const baseStyles = "relative inline-flex items-center justify-center font-condensed font-bold uppercase tracking-widest transition-all duration-200 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden border-2";
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-5 text-xl",
    xl: "px-12 py-6 text-2xl"
  };

  const variants = {
    primary: "border-iron-red bg-iron-red text-black hover:bg-white hover:border-white hover:text-black",
    secondary: "border-gray-800 bg-black text-white hover:bg-gray-900",
    outline: "border-white/30 text-white bg-transparent hover:border-iron-red hover:text-iron-red",
    glass: "bg-white/5 border-white/10 backdrop-blur-md text-white hover:bg-white/10"
  };

  const width = fullWidth ? "w-full flex" : "";

  return (
    <button 
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${width} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};