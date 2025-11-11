import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import Card from '../../components/ui/Card';

function Hero() {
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

    const socialLinks = [
        { icon: FaTwitter, href: '#', label: 'X' },
        { icon: FaInstagram, href: '#', label: 'Instagram' },
        { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    ];

    return (
        <div className="section-container">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 gradient-text">
                    We pioneered the discount broking model in India.
                </h2>
                <p className="text-xl md:text-2xl text-dark-300">
                    Now, we are breaking ground with our technology.
                </p>
            </motion.div>

            <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent mb-12"
            />

            {/* Main Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16"
            >
                <motion.div variants={itemVariants} className="space-y-6">
                    <p className="text-lg text-dark-300 leading-relaxed">
                        We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers 
                        that traders and investors face in India in terms of cost, support, and technology. We named 
                        the company Stocksy, representing our commitment to making stock trading accessible to everyone.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Today, our disruptive pricing models and in-house technology have made us one of the biggest 
                        stock brokers in India.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of 
                        investment platforms, contributing over 15% of all Indian retail trading volumes.
                    </p>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-6">
                    <p className="text-lg text-dark-300 leading-relaxed">
                        In addition, we run a number of popular open online educational and community initiatives to 
                        empower retail traders and investors.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Our fintech fund and incubator has invested in several fintech startups with the goal of growing 
                        the Indian capital markets.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        And yet, we are always up to something new every day. Catch up on the latest updates on our blog 
                        or see what the media is saying about us or learn more about our business and product philosophies.
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent mb-12"
            />

            {/* People Section */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 gradient-text">
                    People
                </h2>

                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-5xl mx-auto">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        className="text-center"
                    >
                        <motion.img
                            src="/media/images/nithinKamath.jpg"
                            alt="Founder"
                            className="w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto mb-6 object-cover shadow-2xl"
                            whileHover={{ rotate: 5 }}
                            transition={{ duration: 0.3 }}
                        />
                        <h3 className="text-2xl font-semibold text-dark-50 mb-2">Abhishek Dubey</h3>
                        <p className="text-dark-400">Founder, CEO</p>
                    </motion.div>

                    <Card className="p-6 text-left">
                        <div className="space-y-4">
                            <p className="text-dark-300 leading-relaxed">
                                Abhishek bootstrapped and founded Stocksy in 2010 to overcome the hurdles he faced 
                                during his decade long stint as a trader. Today, Stocksy has changed the landscape 
                                of the Indian broking industry.
                            </p>

                            <p className="text-dark-300 leading-relaxed">
                                He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market 
                                Data Advisory Committee (MDAC).
                            </p>

                            <div className="flex items-center space-x-4 pt-4">
                                <span className="text-dark-400">Connect on</span>
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        aria-label={social.label}
                                        whileHover={{ scale: 1.2, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="text-dark-400 hover:text-accent-400 transition-colors"
                                    >
                                        <social.icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>
            </motion.div>
        </div>
    );
}

export default Hero;