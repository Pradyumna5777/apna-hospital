import { motion } from 'framer-motion';
import { FaSun, FaMoon, FaClock } from 'react-icons/fa';

export default function Timings() {
  return (
    <section id="timings" className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">OPD Timings</h2>
          <p className="text-slate-600">Consultation hours for Dr. Aabha Rani</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center">
            <div className="w-16 h-16 mx-auto bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center text-3xl mb-4">
              <FaSun />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Morning</h3>
            <p className="text-3xl font-extrabold text-brand-blue">8:00 AM - 2:00 PM</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center">
            <div className="w-16 h-16 mx-auto bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-4">
              <FaMoon />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Evening</h3>
            <p className="text-3xl font-extrabold text-brand-blue">5:00 PM - 8:00 PM</p>
          </motion.div>
        </div>
        
        <div className="mt-8 text-center bg-red-50 text-brand-red py-3 rounded-full font-bold inline-block px-8 mx-auto w-full max-w-md">
          <FaClock className="inline mr-2" /> 24/7 Emergency Services Available
        </div>
      </div>
    </section>
  );
}