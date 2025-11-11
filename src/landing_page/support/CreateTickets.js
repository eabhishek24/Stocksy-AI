import React from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiUser, FiTrendingUp, FiCreditCard, FiActivity, FiDollarSign, FiArrowRight } from 'react-icons/fi';
import Card from '../../components/ui/Card';

function CreateTickets() {
    const categories = [
        {
            icon: FiPlus,
            title: 'Account Opening',
            links: [
                'Online Account Opening',
                'Offline Account Opening',
                'Company, Partnership and HUF Account Opening',
                'NRI Account Opening',
                'Charges at Stocksy',
                'Stocksy IDFC FIRST Bank 3-in-1 Account',
                'Getting Started',
            ],
        },
        {
            icon: FiUser,
            title: 'Your Stocksy Account',
            links: [
                'Login Credentials',
                'Account Modification and Segment Addition',
                'DP ID and bank details',
                'Your Profile',
                'Transfer and conversion of shares',
            ],
        },
        {
            icon: FiTrendingUp,
            title: 'Trading & Platforms',
            links: [
                'Margin/leverage, Product and Order types',
                'Kite Web and Mobile',
                'Trading FAQs',
                'Corporate Actions',
                'Sentinel',
                'Kite API',
                'Pi and other platforms',
                'Stockreports+',
                'GTT',
            ],
        },
        {
            icon: FiCreditCard,
            title: 'Funds',
            links: [
                'Adding Funds',
                'Fund Withdrawal',
                'eMandates',
                'Adding Bank Accounts',
            ],
        },
        {
            icon: FiActivity,
            title: 'Console',
            links: [
                'Reports',
                'Ledger',
                'Portfolio',
                '60 Day Challenge',
            ],
        },
        {
            icon: FiDollarSign,
            title: 'Coin',
            links: [
                'Understanding Mutual Funds',
                'About Coin',
                'Buying and Selling through Coin',
                'Starting an SIP',
            ],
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
        <section className="section-container bg-gradient-to-b from-dark-900 to-dark-800">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-display font-bold mb-12 gradient-text text-center"
                >
                    To create a ticket, select a relevant topic
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                        >
                            <Card className="p-6 h-full hover:border-accent-500/50">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center mr-3">
                                        <category.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h4 className="text-xl font-semibold text-dark-50">
                                        {category.title}
                                    </h4>
                                </div>
                                <ul className="space-y-2">
                                    {category.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <motion.a
                                                href="#"
                                                whileHover={{ x: 5 }}
                                                className="text-dark-300 hover:text-accent-400 transition-colors flex items-center group text-sm"
                                            >
                                                <span>{link}</span>
                                                <FiArrowRight className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </motion.a>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default CreateTickets;