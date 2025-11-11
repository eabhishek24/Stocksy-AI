import React from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card';

function Hero() {
    const pricingFeatures = [
        {
            image: '/media/images/pricing0.svg',
            title: 'Free equity delivery',
            description: 'All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            image: '/media/images/intradayTrades.svg',
            title: 'Intraday and F&O trades',
            description: 'Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.',
            gradient: 'from-accent-500 to-primary-500',
        },
        {
            image: '/media/images/pricingMF.svg',
            title: 'Free direct MF',
            description: 'All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.',
            gradient: 'from-blue-500 to-cyan-500',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="section-container">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-8"
            >
                {pricingFeatures.map((feature, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                    >
                        <Card className="p-6 text-center h-full hover:border-accent-500/50">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ duration: 0.3 }}
                                className="mb-6"
                            >
                                <img
                                    src={feature.image}
                                    alt={feature.title}
                                    className="w-24 h-24 mx-auto"
                                />
                            </motion.div>
                            <h3 className="text-xl font-semibold text-dark-50 mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-dark-300 leading-relaxed">
                                {feature.description}
                            </p>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

export default Hero;