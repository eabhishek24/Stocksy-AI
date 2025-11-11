import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiUsers, FiBellOff, FiLayers, FiTrendingUp } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

function Stats() {
    const features = [
        {
            icon: FiUsers,
            title: 'Customer-First Always',
            description: 'That\'s why 1.3+ crore customers trust Stocksy with ₹3.5+ lakhs crore worth of equity investment',
        },
        {
            icon: FiBellOff,
            title: 'No spam or gimmicks',
            description: 'No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you can use at your pace, the way you like.',
        },
        {
            icon: FiLayers,
            title: 'The Stocksy Universe',
            description: 'Not just an app but a whole ecosystem. Our investment in 30+ fintech startups offer you tailored services specific to your needs.',
        },
        {
            icon: FiTrendingUp,
            title: 'Do better with money',
            description: 'With initiatives like Nudge and Kill Switch, we don\'t just facilitate transactions, but actively help you to do better with your money.',
        },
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
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="section-container bg-gradient-to-b from-dark-900 to-dark-800">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Features */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl font-display font-bold mb-12 gradient-text"
                        >
                            Trust with Confidence
                        </motion.h2>

                        <div className="space-y-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 10 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <Card className="p-6 hover:border-accent-500/50">
                                        <div className="flex items-start space-x-4">
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
                                                    <feature.icon className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold text-dark-50 mb-2">
                                                    {feature.title}
                                                </h3>
                                                <p className="text-dark-300 leading-relaxed">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <motion.img
                            src="/media/images/ecosystem.png"
                            alt="Stocksy Ecosystem"
                            className="w-full rounded-2xl shadow-2xl"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        />
                        
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Link to="/product">
                                <Button variant="primary" className="w-full sm:w-auto">
                                    Explore our Products
                                </Button>
                            </Link>
                            <Link to="/product">
                                <Button variant="outline" className="w-full sm:w-auto">
                                    Try Demo
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Stats;