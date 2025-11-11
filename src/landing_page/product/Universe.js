import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

function Universe() {
    const partners = [
        {
            image: '/media/images/smallcaseLogo.png',
            alt: 'Smallcase',
            description: 'Thematic Investment platform',
        },
        {
            image: '/media/images/streakLogo.png',
            alt: 'Streak',
            description: 'Algo & strategy platform',
        },
        {
            image: '/media/images/sensibullLogo.svg',
            alt: 'Sensibull',
            description: 'Options Trading Platform',
        },
        {
            image: '/media/images/zerodhaFundhouse.png',
            alt: 'Stocksy Fundhouse',
            description: 'Asset Management',
        },
        {
            image: '/media/images/goldenpiLogo.png',
            alt: 'Goldenpi',
            description: 'Bonds Trading Platform',
        },
        {
            image: '/media/images/dittoLogo.png',
            alt: 'Ditto',
            description: 'Insurance',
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
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="section-container bg-gradient-to-b from-dark-800 to-dark-900">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 gradient-text">
                        The Stocksy Universe
                    </h2>
                    <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                        Extend your trading and investment experience even further with our partner platforms
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
                >
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                        >
                            <Card className="p-6 text-center hover:border-accent-500/50">
                                <motion.img
                                    src={partner.image}
                                    alt={partner.alt}
                                    className="w-32 h-32 mx-auto mb-4 object-contain"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <p className="text-dark-300">{partner.description}</p>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                >
                    <Link to="/signup">
                        <Button variant="primary" className="text-lg px-10 py-5">
                            Sign Up Now
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

export default Universe;