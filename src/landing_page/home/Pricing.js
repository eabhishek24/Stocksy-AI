import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Card from '../../components/ui/Card';

function Pricing() {
    const pricingPlans = [
        {
            amount: '₹0',
            title: 'Free Equity Delivered',
            description: 'Free equity delivered and direct mutual funds',
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            amount: '₹20',
            title: 'Intraday and F&O',
            description: 'Flat ₹20 for intraday and F&O trades',
            gradient: 'from-accent-500 to-primary-500',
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
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Column - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5"
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 gradient-text">
                            Unbeatable Pricing
                        </h2>
                        <p className="text-xl text-dark-300 mb-8 leading-relaxed">
                            We pioneered the concept of discount broking and price transparency in India. 
                            Flat fees and no hidden charges.
                        </p>
                        <Link to="/pricing">
                            <motion.div
                                whileHover={{ x: 5 }}
                                className="inline-flex items-center text-accent-400 hover:text-accent-300 font-semibold group cursor-pointer"
                            >
                                See pricing
                                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Right Column - Pricing Cards */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="lg:col-span-7"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            {pricingPlans.map((plan, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    <Card className="p-8 text-center relative overflow-hidden">
                                        {/* Gradient Background */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-10 rounded-xl`} />
                                        
                                        <div className="relative z-10">
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.2, type: 'spring' }}
                                                className={`text-5xl font-bold mb-4 bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                                            >
                                                {plan.amount}
                                            </motion.div>
                                            <h3 className="text-xl font-semibold text-dark-50 mb-3">
                                                {plan.title}
                                            </h3>
                                            <p className="text-dark-300">
                                                {plan.description}
                                            </p>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Pricing;