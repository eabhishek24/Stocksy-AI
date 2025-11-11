import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { FiArrowRight, FiTrendingUp, FiBarChart2, FiDollarSign } from 'react-icons/fi';

function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut',
            },
        },
    };

    return (
        <div className="relative min-h-[calc(100vh-3rem)] flex flex-col justify-start overflow-hidden pt-2 md:pt-4">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)] animate-gradient" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.1),transparent_50%)] animate-gradient" style={{ animationDelay: '2s' }} />
            </div>

            <div className="relative z-10 px-6 sm:px-8 lg:px-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center max-w-5xl mx-auto"
                >
                    {/* Hero Image */}
                    <motion.div
                        variants={itemVariants}
                        className="mb-8 md:mb-12"
                    >
                        <motion.img
                            src='/media/images/homeHero.png'
                            alt="Stocksy Trading Platform"
                            className="w-full max-w-4xl mx-auto rounded-2xl shadow-2xl shadow-accent-500/20"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight"
                    >
                        <span className="gradient-text">Invest in</span>
                        <br />
                        <span className="text-dark-50">Everything</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-dark-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                    >
                        Modern platform to invest in Stocks, Derivatives, Mutual Funds, and more.
                        <br />
                        <span className="text-dark-400">Simple, transparent, and powerful.</span>
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                    >
                        <Link to="/signup">
                            <Button variant="primary" className="text-lg px-8 py-4 group">
                                Get Started
                                <FiArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/product">
                            <Button variant="outline" className="text-lg px-8 py-4">
                                Explore Products
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Feature Icons */}
                    <motion.div
                        variants={itemVariants}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
                    >
                        {[
                            { icon: FiTrendingUp, label: 'Stocks' },
                            { icon: FiBarChart2, label: 'Derivatives' },
                            { icon: FiDollarSign, label: 'Mutual Funds' },
                            { icon: FiTrendingUp, label: 'More' },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="glass rounded-xl p-6 text-center"
                            >
                                <feature.icon className="w-8 h-8 md:w-10 md:h-10 mx-auto mb-3 text-accent-400" />
                                <p className="text-sm md:text-base text-dark-300 font-medium">{feature.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-6 h-10 border-2 border-dark-600 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1 h-3 bg-accent-500 rounded-full mt-2"
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}

export default Hero;
