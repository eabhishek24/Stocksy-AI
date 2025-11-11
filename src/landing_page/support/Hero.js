import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiExternalLink } from 'react-icons/fi';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';

function Hero() {
    const [searchQuery, setSearchQuery] = useState('');

    const quickLinks = [
        'Track account opening',
        'Track segment activation',
        'Intraday margins',
        'Kite user manual',
    ];

    const featured = [
        'Current Takeovers and Delisting - January 2024',
        'Latest Intraday Leverages - MIS & CO',
    ];

    return (
        <section className="relative bg-gradient-to-br from-primary-600 via-accent-600 to-primary-700 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
            </div>

            <div className="section-container relative z-10">
                <div className="flex justify-between items-center mb-8">
                    <motion.h4
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xl font-semibold"
                    >
                        Support Portal
                    </motion.h4>
                    <motion.a
                        href="#"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={{ scale: 1.05 }}
                        className="text-white hover:text-accent-200 transition-colors font-semibold"
                    >
                        Track Tickets
                    </motion.a>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl md:text-4xl font-display font-bold mb-6"
                        >
                            Search for an answer or browse help topics
                            <br />
                            to create a ticket
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="relative mb-6"
                        >
                            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
                                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-wrap gap-4"
                        >
                            {quickLinks.map((link, index) => (
                                <motion.a
                                    key={index}
                                    href="#"
                                    whileHover={{ scale: 1.05, x: 5 }}
                                    className="text-white/90 hover:text-white transition-colors text-sm font-medium"
                                >
                                    {link}
                                </motion.a>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="md:pl-8"
                    >
                        <Card className="p-6 bg-white/10 backdrop-blur-lg border-white/20">
                            <h3 className="text-xl font-semibold mb-4 text-white">Featured</h3>
                            <ul className="space-y-3">
                                {featured.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href="#"
                                            className="text-white/90 hover:text-white transition-colors flex items-center group"
                                        >
                                            <span className="mr-2">{index + 1}.</span>
                                            <span>{item}</span>
                                            <FiExternalLink className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Hero;