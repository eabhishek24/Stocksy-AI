import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiMessageCircle, FiArrowRight } from 'react-icons/fi';
import Card from '../../components/ui/Card';

function Education() {
    const educationResources = [
        {
            icon: FiBook,
            title: 'Varsity',
            description: 'The largest online stock market education book in the world covering everything from the basics to advanced trading',
            link: '#',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            icon: FiMessageCircle,
            title: 'Trading Q&A',
            description: 'The most active trading and investment community in India for all your market related queries',
            link: '#',
            gradient: 'from-purple-500 to-pink-500',
        },
    ];

    return (
        <section className="section-container">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1"
                    >
                        <motion.img
                            src="/media/images/education.svg"
                            alt="Education"
                            className="w-full rounded-2xl shadow-2xl"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        />
                    </motion.div>

                    {/* Right Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2"
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 gradient-text">
                            Free and Open Market Education
                        </h2>

                        <div className="space-y-6">
                            {educationResources.map((resource, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    whileHover={{ x: 10 }}
                                >
                                    <Card className="p-6 hover:border-accent-500/50 cursor-pointer group">
                                        <div className="flex items-start space-x-4">
                                            <div className="flex-shrink-0">
                                                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${resource.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                                    <resource.icon className="w-6 h-6 text-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-semibold text-dark-50 mb-2 group-hover:text-accent-400 transition-colors">
                                                    {resource.title}
                                                </h3>
                                                <p className="text-dark-300 mb-4 leading-relaxed">
                                                    {resource.description}
                                                </p>
                                                <a
                                                    href={resource.link}
                                                    className="inline-flex items-center text-accent-400 hover:text-accent-300 font-semibold group/link"
                                                >
                                                    Learn more
                                                    <FiArrowRight className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                                                </a>
                                            </div>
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

export default Education;