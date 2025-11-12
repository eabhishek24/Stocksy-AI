import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrolled(latest > 20);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const navLinks = [
    { path: '/product', label: 'Products' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/about', label: 'About' },
    { path: '/support', label: 'Support' },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-900/95 backdrop-blur-xl border-b border-dark-700/50 shadow-lg shadow-dark-900/50' 
          : 'bg-dark-900/80 backdrop-blur-md border-b border-dark-800/30'
      }`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex items-center justify-between h-10 md:h-11 py-0">
          {/* Logo */}
          <Link to="/" className="flex items-center group relative z-10 h-full">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center"
            >
              <span className="text-2xl md:text-3xl font-display font-extrabold tracking-tight leading-none select-none whitespace-nowrap">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                  Stock
                </span>
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  sy AI
                </span>
              </span>


              {/* Subtle glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                initial={false}
              />
            </motion.div>
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive: active }) =>
                  `relative px-4 lg:px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    active 
                      ? 'text-white' 
                      : 'text-dark-300 hover:text-dark-100'
                  }`
                }
              >
                {({ isActive: active }) => (
                  <>
                    <span className="relative z-10">{link.label}</span>
                    {active && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full"
                        initial={false}
                        transition={{ 
                          type: 'spring', 
                          stiffness: 380, 
                          damping: 30,
                          mass: 0.5
                        }}
                      />
                    )}
                    {/* Hover underline */}
                    {!active && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-purple-500/0 via-pink-500/50 to-blue-500/0"
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileHover={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            {/* Login button */}
            <Link to="/login">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 6px 18px -4px rgba(168,85,247,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
                className="px-3.5 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-md hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 transition-all duration-300 shadow-md shadow-purple-500/25 leading-none"
              >
                Login
              </motion.button>
            </Link>

            {/* Sign Up link */}
            <NavLink
              to="/signup"
              className={({ isActive: active }) =>
                `relative px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  active ? 'text-white' : 'text-dark-300 hover:text-dark-100'
                }`
              }
            >
              {({ isActive: active }) => (
                <>
                  <span className="relative z-10">Sign Up</span>
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                        mass: 0.5,
                      }}
                    />
                  )}
                  {!active && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-purple-500/0 via-pink-500/40 to-blue-500/0"
                      initial={{ scaleX: 0, opacity: 0 }}
                      whileHover={{ scaleX: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </>
              )}
            </NavLink>
        </div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-dark-300 hover:text-white transition-colors rounded-lg hover:bg-dark-800/50 relative z-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {isMobileMenuOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenu className="w-6 h-6" />
              )}
            </motion.div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence mode="wait">
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-dark-700/50 mt-2"
            >
              <div className="py-4 space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive: active }) =>
                        `block px-4 py-3 rounded-lg text-dark-300 hover:text-white transition-all duration-200 ${
                          active 
                            ? 'text-white bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 border-l-2 border-purple-500' 
                            : 'hover:bg-dark-800/50'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <div className="pt-4 space-y-2 border-t border-dark-700/50 mt-4">
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-lg shadow-lg shadow-purple-500/25"
                    >
                      Login
                    </motion.button>
                  </Link>
                  <NavLink
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive: active }) =>
                      `block w-full px-4 py-3 text-center text-sm font-medium rounded-lg transition-colors duration-200 ${
                        active
                          ? 'text-white bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 border-l-2 border-purple-500'
                          : 'text-dark-200 hover:text-white hover:bg-dark-800/50'
                      }`
                    }
                  >
                    Sign Up
                  </NavLink>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

export default NavBar;
