import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

function Hero() {
    return ( 
        <section className="section-container text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 gradient-text">
                    Technology
                </h2>
                <p className="text-xl md:text-2xl text-dark-300 mb-6 leading-relaxed">
                    Sleek, modern, and intuitive trading platforms
                </p>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-dark-400"
                >
                    Check out our{' '}
                    <Link
                        to="/pricing"
                        className="text-accent-400 hover:text-accent-300 font-semibold inline-flex items-center group"
                    >
                        Investment offering
                        <FiArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.p>
            </motion.div>
            
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-12 h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent"
            />
        </section>
     ); 
}

export default Hero;
