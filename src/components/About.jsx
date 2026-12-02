import { motion } from 'framer-motion';
import { FaAward, FaGraduationCap, FaHospital, FaStethoscope, FaCheckCircle } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-slate-50 rounded-r-[100px] -z-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Doctor Image & Badges */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            className="order-2 lg:order-1 flex justify-center lg:justify-start relative"
          >
            <div className="relative w-full max-w-md mt-10 lg:mt-0">
              <img 
                src="/images/doctor.jpeg" 
                alt="Dr. Aabha Rani" 
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5] border-4 border-white"
                onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=800&fit=crop'} 
              />
              
              {/* Floating 24/7 Badge (Bottom Right) */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 bg-brand-blue text-white p-6 rounded-2xl shadow-xl shadow-brand-blue/30 text-center border border-blue-800 z-10"
              >
                <p className="text-3xl font-bold">24/7</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200 mt-1">Available</p>
              </motion.div>

              {/* Floating Exp Badge (Top Left - Now Animated!) */}
              <motion.div 
                animate={{ y: [0, -12, 0] }} 
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-8 -left-4 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100 z-10"
              >
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-brand-red text-xl font-bold shrink-0">
                  <FaAward />
                </div>
                <div className="text-xs font-bold text-slate-700 leading-tight">
                  8+ Years<br/>Experience
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Doctor Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            className="order-1 lg:order-2"
          >
            <div className="inline-block bg-brand-red/10 text-brand-red font-bold px-4 py-1.5 rounded-full mb-4 text-sm tracking-widest uppercase">
              Meet Your Doctor
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 hindi">
              डॉ. आभा रानी
            </h2>

            {/* Main Qualification Box */}
            <div className="bg-slate-50 border-l-4 border-brand-blue p-5 rounded-r-2xl mb-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 text-brand-blue rounded-full flex items-center justify-center text-xl shrink-0 mt-1">
                  <FaGraduationCap />
                </div>
                <div>
                  <p className="font-extrabold text-slate-900 text-lg leading-tight hindi">
                    एम.बी.बी.एस, एम.एस. (प्रसूति एवं स्त्री रोग)
                  </p>
                  <p className="text-sm font-semibold text-brand-blue mt-1">
                    MBBS (Gold Medalist), MS (Obs & Gynae)
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-1 italic">
                    Specialist in Gynecology, Obstetrics & Infertility
                  </p>
                </div>
              </div>
            </div>

            {/* Professional Experience List */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FaStethoscope className="text-brand-green" /> Professional Experience
              </h3>
              <ul className="space-y-3">
                {[
                  'पूर्व रेजिडेंट, एम्स, पटना',
                  'पूर्व रेजिडेंट, बर्दवान मेडिकल कॉलेज पूर्व सीनियर रेजिडेंट',
                  'रामपुरहाट सरकारी मेडिकल कॉलेज',
                  'पूर्व सीनियर कंसल्टेंट, आसनसोल जिला अस्पताल',
                  'पूर्व सीनियर कंसल्टेंट, दुर्गापुर एस. डी. अस्पताल',
                ].map((exp, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-slate-600 hindi text-sm sm:text-base leading-relaxed"
                  >
                    <FaCheckCircle className="text-brand-green mt-1 shrink-0 text-xs" />
                    {exp}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Hospital Facility Card */}
            <div className="bg-gradient-to-r from-brand-blue to-blue-900 rounded-2xl p-5 text-white flex items-center justify-between shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl backdrop-blur-sm">
                  <FaHospital />
                </div>
                <div>
                  <p className="font-bold text-lg">10+ Bedded Facility</p>
                  <p className="text-xs text-blue-200">All modern medical facilities available</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}