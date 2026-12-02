import { motion } from 'framer-motion';
import { FaCheckCircle, FaPhoneAlt } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50 rounded-bl-[100px] -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-block bg-brand-green/10 text-brand-green font-bold px-4 py-1.5 rounded-full mb-6 hindi">
              हर नारी का सेहत, हमारी प्राथमिकता
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-4">
              Expert Care for <br />
              <span className="text-brand-red">Mother & Child</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg">
              Welcome to Apna Hospital. Led by <strong>Dr. Aabha Rani</strong> (MBBS Gold Medalist, MS), providing premium Maternity, Fertility, and Gynecological care in Siwan.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="tel:9931677685" className="bg-brand-blue text-white px-8 py-3.5 rounded-full font-bold shadow-xl shadow-brand-blue/30 hover:bg-blue-900 transition-all hover:-translate-y-1 flex items-center gap-2">
                <FaPhoneAlt className="text-sm" /> Call Us Now
              </a>

              <a href="https://wa.me/919472518756" target="_blank" rel="noreferrer" className="bg-white text-brand-green border-2 border-brand-green px-8 py-3.5 rounded-full font-bold shadow-sm hover:bg-green-50 transition-all flex items-center gap-2">
                WhatsApp Us
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <FaCheckCircle className="text-brand-red" /> 24/7 Available
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <FaCheckCircle className="text-brand-red" /> 8+ Years Experience
              </div>
            </div>
          </motion.div>

          {/* Doctor Image & Graphics */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex justify-center">
            
            {/* Image Container (z-0) */}
            <div className="relative z-0 rounded-[2rem] overflow-hidden shadow-2xl bg-brand-blue aspect-[4/5] max-w-md w-full border-8 border-white">
              <img 
                src="/images/doctor.jpeg" 
                alt="Dr. Aabha Rani" 
                className="w-full h-full object-cover object-top"
                onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop'} 
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-blue/90 to-transparent p-6 text-white text-center">
                <h2 className="text-2xl font-bold hindi">डॉ. आभा रानी</h2>
                <p className="text-sm font-medium opacity-90">MS (Obs & Gynae) | MBBS (Gold Medalist)</p>
              </div>
            </div>
            
            {/* Floating Badge (z-10 + Animation) */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-6 sm:-left-10 z-10 bg-white p-4 rounded-2xl shadow-2xl shadow-brand-blue/10 flex items-center gap-3 border border-slate-100"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-brand-red text-xl font-bold">24/7</div>
              <div className="text-xs font-bold text-slate-700 leading-tight">Emergency<br/>Services</div>
            </motion.div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}