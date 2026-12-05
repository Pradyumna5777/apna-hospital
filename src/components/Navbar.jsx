import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhoneAlt, FaChevronRight, FaHospital } from 'react-icons/fa';
import { Link } from 'react-scroll';

const navItems = [
  { name: 'Home', to: 'home' },
  { name: 'Services', to: 'services' },
  { name: 'About Doctor', to: 'about' },
  { name: 'Timings', to: 'timings' },
  { name: 'Gallery', to: 'gallery' },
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
              src="/images/newlogo.jpeg" 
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
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 lg:hidden shadow-2xl flex flex-col"
            >
              {/* 🌟 Top Header with Background Image 🌟 */}
              <div className="relative h-48 w-full shrink-0 overflow-hidden">
                {/* Background Image */}
                <img 
                  src="/images/bg.png" 
                  alt="Apna Hospital" 
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.classList.add('bg-brand-blue');
                  }}
                />
                
                {/* Gradient Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/60 to-transparent" />

                {/* Header Content (Logo & Title) */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                       <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                         <FaHospital className="text-sm" />
                       </div>
                       <p className="text-[10px] font-bold text-white/80 tracking-widest uppercase">Welcome to</p>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white leading-tight">Apna Hospital</h2>
                    <p className="text-xs text-white/90 hindi mt-0.5">आपका विश्वास, हमरा वादा</p>
                  </div>
                  
                  {/* Cross (Close) Button */}
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="w-9 h-9 mb-1 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-brand-red transition-colors duration-300 border border-white/30"
                    aria-label="Close menu"
                  >
                    <FaTimes className="text-sm" />
                  </button>
                </div>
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
                  Care · Trust · Happiness
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}