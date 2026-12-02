import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhoneAlt, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-scroll';

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'Services', to: 'services' },
  { name: 'About Doctor', to: 'about' },
  { name: 'Timings', to: 'timings' },
  { name: 'Contact', to: 'contact' },
];

// Stagger animation for the mobile menu links
const menuVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', stiffness: 300, damping: 30 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300 } },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-md py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="home" smooth={true} className="flex items-center gap-3 cursor-pointer z-50">
            <img 
              src="/images/logo.png" 
              alt="Apna Hospital Logo" 
              className="h-12 w-auto object-contain" 
              onError={(e) => e.target.src = 'https://ui-avatars.com/api/?name=AH&background=1e3a8a&color=fff'} 
            />
            <div>
              <h1 className="text-xl font-bold text-brand-blue leading-tight">APNA HOSPITAL</h1>
              <p className="text-[10px] font-bold text-brand-red tracking-widest uppercase">Care Trust Happiness</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.to} 
                to={item.to} 
                smooth={true} 
                offset={-80} 
                className="text-slate-600 font-semibold hover:text-brand-blue cursor-pointer transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <a href="tel:9931677685" className="bg-brand-blue text-white px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 hover:bg-blue-900 transition-colors shadow-lg">
              <FaPhoneAlt /> Call Now
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden relative z-50 text-2xl text-brand-blue p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Slide-in Panel */}
            <motion.div
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-50 lg:hidden shadow-2xl flex flex-col"
            >
              {/* Panel Header with Cross Button */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100 mt-16">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Menu</span>
                
                {/* The Cross (Close) Button */}
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-brand-red hover:text-white transition-colors duration-300"
                  aria-label="Close menu"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>

              {/* Nav Links */}
              <div className="flex-1 overflow-y-auto py-6 px-4">
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <motion.li key={item.to} variants={itemVariants}>
                      <Link
                        to={item.to}
                        smooth={true}
                        offset={-80}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between p-4 rounded-xl text-lg font-bold text-slate-700 hover:bg-brand-blue/5 hover:text-brand-blue cursor-pointer transition-colors group"
                      >
                        {item.name}
                        <FaChevronRight className="text-slate-300 group-hover:text-brand-blue text-sm transition-colors" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Panel Footer (Call Button) */}
              <div className="p-6 border-t border-slate-100 bg-slate-50">
                <a 
                  href="tel:9931677685" 
                  className="flex items-center justify-center gap-2 bg-brand-blue text-white w-full py-4 rounded-xl font-bold shadow-lg shadow-brand-blue/30 hover:bg-blue-900 transition-colors"
                >
                  <FaPhoneAlt /> Call: 9931677685
                </a>
                <p className="text-center text-xs text-slate-500 mt-4 font-medium">
                  Apna Hospital · Siwan
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}