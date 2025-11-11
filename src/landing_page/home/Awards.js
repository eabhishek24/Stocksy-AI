import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

function Awards() {
    const investmentTypes = [
        ['Futures and Options', 'Commodity Derivatives', 'Currency Derivatives'],
        ['Stocks and IPOs', 'Direct Mutual Funds', 'Bonds and Govt. Securities'],
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="section-container bg-gradient-to-b from-dark-800 to-dark-900">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.img
                            src='/media/images/largestBroker.svg'
                            alt="Largest Stock Broker"
                            className="w-full rounded-2xl shadow-2xl"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.div>

                    {/* Right Column - Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl font-display font-bold mb-6 gradient-text"
                        >
                            Largest stock broker in India
                        </motion.h2>
                        
                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-dark-300 mb-8 leading-relaxed"
                        >
                            2+ million Stocksy clients contribute to over 15% of all retail order volumes in India daily by Trading and Investing in:
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="grid md:grid-cols-2 gap-6 mb-8"
                        >
                            {investmentTypes.map((column, colIndex) => (
                                <ul key={colIndex} className="space-y-3">
                                    {column.map((item, itemIndex) => (
                                        <motion.li
                                            key={itemIndex}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: colIndex * 0.1 + itemIndex * 0.1 }}
                                            className="flex items-center text-dark-300"
                                        >
                                            <FiCheckCircle className="w-5 h-5 text-accent-400 mr-3 flex-shrink-0" />
                                            <span>{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <img
                                src="/media/images/pressLogos.png"
                                alt="Press Logos"
                                className="w-full max-w-2xl rounded-lg opacity-90 hover:opacity-100 transition-opacity"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Awards;