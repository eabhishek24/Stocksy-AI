import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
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
        {
            href: "https://github.com/eabhishek24",
            label: "GitHub",
            icon: FaGithub,
        },
        {
            href: "https://www.instagram.com/isabhishekk_/",
            label: "Instagram",
            icon: FaInstagram,
        },
        {
            href: "https://x.com/abhishekdu24",
            label: "X (Twitter)",
            icon: FaXTwitter,
        },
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
                        We started Stocksy AI with a mission to make investing smarter, simpler, and more human. By blending advanced analytics, automation, and personalized AI insights, we empower traders and investors to make informed financial decisions — without the noise.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Our technology-first approach has reimagined what’s possible in fintech. From real-time portfolio insights and sentiment tracking to AI-driven trade analysis, Stocksy AI brings professional-grade intelligence to every investor’s fingertips.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Today, we’re not just another trading platform — we’re a movement towards intelligent, emotion-aware investing. With continuous innovation and transparent design, Stocksy AI is setting new benchmarks for the future of financial technology.
                    </p>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-6">
                    <p className="text-lg text-dark-300 leading-relaxed">
                        At Stocksy AI, we believe that great technology doesn’t just execute — it understands. Our adaptive AI models learn from every trade, trend, and emotion to provide smarter insights over time. 
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Stocksy AI enables retail investors to think like institutions — without needing a financial background. Our goal is simple: democratize access to intelligent investing and make data-driven decisions effortless for everyone.
                    </p>

                    <p className="text-lg text-dark-300 leading-relaxed">
                        Innovation doesn’t stop at automation. With emotion analysis, real-time reporting, and AI-powered financial advisors, Stocksy AI is leading the shift towards emotionally aware, predictive investing. 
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
                            src="/media/images/abhishekdubey.jpg"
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
                                Abhishek founded Stocksy AI with a vision to bridge the gap between human intuition and machine intelligence in investing.
                            </p>

                            <p className="text-dark-300 leading-relaxed">
                                Full Stack MERN Developer | AI-Powered Innovator | Open Source Enthusiast
                            </p>

                            <div className="flex items-center space-x-4 pt-4">
                                <span className="text-dark-400">Connect on</span>
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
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