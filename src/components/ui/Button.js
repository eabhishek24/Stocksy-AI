import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  disabled = false,
  type = 'button',
  ...props 
}) => {
  const baseClasses = 'px-6 py-3 font-semibold rounded-lg transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-500 to-primary-500 text-white hover:from-accent-600 hover:to-primary-600 hover:scale-105 hover:shadow-lg hover:shadow-accent-500/50',
    secondary: 'bg-dark-800 text-dark-50 border border-dark-700 hover:bg-dark-700 hover:border-dark-600 hover:scale-105',
    outline: 'bg-transparent text-dark-50 border-2 border-accent-500 hover:bg-accent-500/10 hover:scale-105',
    ghost: 'bg-transparent text-dark-50 hover:bg-dark-800 hover:scale-105',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;

