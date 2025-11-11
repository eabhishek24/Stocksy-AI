import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

function Footer() {
    const footerLinks = {
        company: [
            { label: 'About', path: '/about' },
            { label: 'Products', path: '/product' },
            { label: 'Pricing', path: '/pricing' },
            { label: 'Referral programme', path: '#' },
            { label: 'Careers', path: '#' },
            { label: 'Stocksy.tech', path: '#' },
            { label: 'Press & media', path: '#' },
            { label: 'Stocksy cares (CSR)', path: '#' },
        ],
        support: [
            { label: 'Contact', path: '/support' },
            { label: 'Support portal', path: '/support' },
            { label: 'Blog', path: '#' },
            { label: 'List of charges', path: '/pricing' },
            { label: 'Downloads & resources', path: '#' },
        ],
        account: [
            { label: 'Open an account', path: '/signup' },
            { label: 'Fund transfer', path: '#' },
            { label: '60 day challenge', path: '#' },
        ],
    };

    const socialLinks = [
        { icon: FaInstagram, href: '#', label: 'Instagram' },
        { icon: FaTwitter, href: '#', label: 'Twitter' },
        { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    ];

    return (
        <footer className="bg-dark-900 border-t border-dark-800">
            <div className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-display font-bold gradient-text mb-4">
                            Stocksy
                        </h3>
                        <p className="text-dark-400 mb-4">
                            © 2010-2024, Stocksy Broking Pvt. Ltd.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    aria-label={social.label}
                                    whileHover={{ scale: 1.2, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 hover:text-accent-400 hover:bg-dark-700 transition-colors"
                                >
                                    <social.icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Company Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h4 className="text-lg font-semibold text-dark-50 mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-dark-400 hover:text-accent-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Support Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h4 className="text-lg font-semibold text-dark-50 mb-4">Support</h4>
                        <ul className="space-y-2">
                            {footerLinks.support.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-dark-400 hover:text-accent-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Account Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h4 className="text-lg font-semibold text-dark-50 mb-4">Account</h4>
                        <ul className="space-y-2">
                            {footerLinks.account.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-dark-400 hover:text-accent-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Legal Text */}
                <div className="border-t border-dark-800 pt-8">
                    <div className="space-y-4 text-xs text-dark-500 leading-relaxed">
                        <p>
                            Stocksy Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633 
                            CDSL/NSDL: Depository services through Stocksy Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 
                            Commodity Trading through Stocksy Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238 
                            Registered Address: Stocksy Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, 
                            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities 
                            broking please write to complaints@stocksy.com, for DP related to dp@stocksy.com. Please ensure you carefully 
                            read the Risk Disclosure Document as prescribed by SEBI | ICF
                        </p>
                        <p>
                            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing 
                            complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, 
                            Speedy redressal of the grievances
                        </p>
                        <p>
                            Investments in securities market are subject to market risks; read all the related documents carefully before investing
                        </p>
                        <p>
                            Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge 
                            in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock 
                            broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number 
                            to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by 
                            NSDL/CDSL every month.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;