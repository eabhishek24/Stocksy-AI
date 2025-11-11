import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import Card from '../../components/ui/Card';

function Brokerage() {
    const charges = [
        'Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order.',
        'Digital contract notes will be sent via e-mail.',
        'Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.',
        'For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).',
        'For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).',
        'If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.',
    ];

    return (
        <section className="section-container bg-gradient-to-b from-dark-800 to-dark-900">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                    <div className="md:col-span-2">
                        <motion.h2
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-display font-bold mb-6 gradient-text"
                        >
                            Brokerage calculator
                        </motion.h2>
                        
                        <Card className="p-6">
                            <ul className="space-y-4">
                                {charges.map((charge, index) => (
                                    <motion.li
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-start text-dark-300"
                                    >
                                        <FiCheckCircle className="w-5 h-5 text-accent-400 mr-3 flex-shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{charge}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </Card>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex md:justify-end items-start"
                    >
                        <motion.a
                            href="#"
                            whileHover={{ x: 5 }}
                            className="inline-flex items-center text-accent-400 hover:text-accent-300 font-semibold text-lg group"
                        >
                            List of charges
                            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Brokerage;