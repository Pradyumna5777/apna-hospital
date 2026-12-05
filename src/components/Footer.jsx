import { FaHospital, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaHeart } from 'react-icons/fa';
import { Link } from 'react-scroll';

const quickLinks = [
  { name: 'Home', to: 'home' },
  { name: 'Services', to: 'services' },
  { name: 'About Doctor', to: 'about' },
  { name: 'Timings', to: 'timings' },
  { name: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 pt-20 pb-8 overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center shadow-lg shadow-brand-blue/20">
                {/* Fallback to AH if logo is missing, otherwise shows your logo */}
                <img 
                  src="/images/newlogo.jpeg" 
                  alt="Apna Hospital" 
                  className="w-10 h-10 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.innerHTML = '<span class="text-brand-blue font-bold text-xl">AH</span>';
                  }}
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white leading-tight">APNA HOSPITAL</h2>
                <p className="text-xs font-bold text-brand-red tracking-widest uppercase">Care Trust Happiness</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md">
              Providing expert Maternity, Fertility, and Gynecological care in Siwan. Led by Dr. Aabha Rani (MBBS Gold Medalist, MS), we are dedicated to the health and well-being of every mother and child.
            </p>
            <p className="inline-block text-sm font-semibold text-brand-green bg-brand-green/10 px-4 py-2 rounded-lg hindi">
              "आपका विश्वास, हमरा वादा"
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link 
                    to={link.to} 
                    smooth={true} 
                    offset={-80}
                    className="text-slate-400 hover:text-brand-red cursor-pointer transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-brand-red transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-brand-red mt-1 shrink-0" />
                <span className="text-slate-400 hindi leading-relaxed">
                  घरमयन मार्केट, गौशाला के सामने, हॉस्पिटल रोड, सिवान (बिहार)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-brand-blue mt-1 shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <a href="tel:9931677685" className="text-slate-400 hover:text-white transition-colors font-medium">9931677685</a>
                  <a href="tel:9472518756" className="text-slate-400 hover:text-white transition-colors font-medium">9472518756</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-brand-green mt-1 shrink-0" />
                <a href="mailto:drabharani127@gmail.com" className="text-slate-400 hover:text-white transition-colors break-all">
                  drabharani127@gmail.com
                </a>
              </li>
              {/* Added WhatsApp Row */}
              <li className="flex items-start gap-3">
                <FaWhatsapp className="text-[#25D366] mt-1 shrink-0 text-base" />
                <a 
                  href="https://wa.me/919472518756" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 hover:text-[#25D366] transition-colors font-medium"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} Apna Hospital. All rights reserved.
          </p>
           {/* Developer Info Container */}
          <div className="flex flex-col items-center md:items-end gap-1.5">
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              Crafted with <FaHeart className="text-brand-red animate-pulse" /> by Satyam Anand
            </p>
            
            <a 
              href="tel:+917654470021" 
              className="text-[11px] text-slate-400 hover:text-white transition-colors bg-slate-800/50 px-2.5 py-1 rounded-md border border-slate-700/50 tracking-wide"
              title="Contact Developer"
            >
              +91 7654470021
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}