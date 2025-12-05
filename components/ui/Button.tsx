import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '' 
}) => {
  const baseStyles = "px-8 py-3 font-display tracking-widest text-sm uppercase transition-all duration-300 ease-out border backdrop-blur-sm relative overflow-hidden group";
  
  const variants = {
    // Primary: Clean White/Mist, distinct from the dark background.
    primary: "bg-mist text-background border-mist hover:bg-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]",
    // Outline: Subtle steel border, glows orange on hover.
    outline: "bg-transparent text-mist border-steel hover:border-orange hover:text-orange"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};