import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import Button from '../../components/ui/Button';

function RightSection({ 
    imageURL,
    productName,
    productDescription,
    linkUrl 
}) {
    const navigate = useNavigate();
    
    const handleSectionClick = () => {
        if (!linkUrl) {
            return; 
        }

        if (linkUrl.startsWith('http://') || linkUrl.startsWith('https://')) {
            window.open(linkUrl, '_blank', 'noopener,noreferrer');
        } else {
            navigate(linkUrl);
        }
    };

    const handleLinkClick = (e) => {
        e.stopPropagation(); 
    };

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
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    return ( 
        <section className="section-container bg-gradient-to-b from-dark-900 to-dark-800">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                >
                    {/* Left Column - Content */}
                    <motion.div
                        variants={itemVariants}
                        className="space-y-6"
                    >
                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text"
                        >
                            {productName}
                        </motion.h2>
                        
                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-dark-300 leading-relaxed"
                        >
                            {productDescription}
                        </motion.p>
                        
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-4"
                        >
                            <Button
                                variant="primary"
                                onClick={handleSectionClick}
                                className="group"
                            >
                                Try Demo
                                <FiExternalLink className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                variant="outline"
                                onClick={(e) => {
                                    handleLinkClick(e);
                                    // Add learn more functionality
                                }}
                            >
                                Learn More
                                <FiArrowRight className="inline-block ml-2" />
                            </Button>
                        </motion.div>
                        
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-4 pt-4"
                        >
                            <motion.a
                                href="#"
                                onClick={handleLinkClick}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="block"
                            >
                                <img
                                    src="/media/images/googlePlayBadge.svg"
                                    alt="Get it on Google Play"
                                    className="h-12 md:h-14 hover:opacity-80 transition-opacity"
                                />
                            </motion.a>
                            <motion.a
                                href="#"
                                onClick={handleLinkClick}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="block"
                            >
                                <img
                                    src="/media/images/appStoreBadge.svg"
                                    alt="Download on the App Store"
                                    className="h-12 md:h-14 hover:opacity-80 transition-opacity"
                                />
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <motion.div
                            whileHover={{ scale: 1.02, rotate: 1 }}
                            transition={{ duration: 0.3 }}
                            className="relative rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src={imageURL}
                                alt={productName}
                                className="w-full h-auto"
                            />
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/20 to-transparent pointer-events-none" />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

export default RightSection;