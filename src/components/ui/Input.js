import React from 'react';
import { motion } from 'framer-motion';

const Input = ({ 
    label, 
    type = 'text', 
    name, 
    value, 
    onChange, 
    placeholder, 
    error,
    className = '',
    ...props 
}) => {
    return (
        <div className={`mb-6 ${className}`}>
            {label && (
                <label 
                    htmlFor={name} 
                    className="block text-sm font-medium text-dark-300 mb-2"
                >
                    {label}
                </label>
            )}
            <motion.input
                whileFocus={{ scale: 1.01 }}
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`input-modern ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
                {...props}
            />
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-red-400"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

export default Input;

