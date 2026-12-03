import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', date: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    const text = `Hello Dr. Aabha Rani, I would like to book an appointment.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0APreferred Date: ${form.date}`;
    
    setTimeout(() => {
      window.open(`https://wa.me/919472518756?text=${text}`, '_blank');
      setStatus('idle');
      setForm({ name: '', phone: '', date: '' });
    }, 500);
  };

  // Google Maps Embed URL (Extracted from your short link)
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3578.9705324913116!2d84.368325!3d26.230147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjbCsDEzJzQ4LjUiTiA4NMKwMjInMDYuMCJF!5e0!3m2!1sen!2sin!4v1796283773810!5m2!1sen!2sin";

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white rounded-l-[100px] -z-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-block bg-brand-blue/10 text-brand-blue font-bold px-4 py-1.5 rounded-full mb-4 text-sm tracking-widest uppercase">
            Get in Touch
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Book Your Appointment
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Reach out to us for consultations, emergencies, or any queries. We are here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Contact Info (4 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            className="lg:col-span-4 space-y-6"
          >
            {/* Location Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-red/10 text-brand-red rounded-2xl flex items-center justify-center text-xl shrink-0">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Our Location</h3>
                <p className="text-slate-600 hindi text-sm leading-relaxed">
                  घरमयन मार्केट, गौशाला के सामने, हॉस्पिटल रोड, सिवान (बिहार)
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center text-xl shrink-0">
                <FaPhoneAlt />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">Call Us</h3>
                <div className="flex flex-col gap-1.5">
                  <a href="tel:9931677685" className="text-slate-600 hover:text-brand-blue font-semibold transition-colors">+91 99316 77685</a>
                  <a href="tel:9472518756" className="text-slate-600 hover:text-brand-blue font-semibold transition-colors">+91 94725 18756</a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center text-xl shrink-0">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                <a href="mailto:drabharani127@gmail.com" className="text-slate-600 hover:text-brand-green font-semibold transition-colors break-all text-sm">
                  drabharani127@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Column 2: WhatsApp Form (4 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="lg:col-span-4 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-400 to-green-600" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500 text-2xl">
                <FaWhatsapp />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">WhatsApp Booking</h3>
                <p className="text-xs text-slate-500">Fast & direct confirmation</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Patient Name</label>
                <input 
                  required 
                  type="text" 
                  value={form.name}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all text-sm font-medium" 
                  placeholder="Enter full name" 
                  onChange={(e) => setForm({...form, name: e.target.value})} 
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Mobile Number</label>
                <input 
                  required 
                  type="tel" 
                  value={form.phone}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all text-sm font-medium" 
                  placeholder="Enter 10-digit number" 
                  onChange={(e) => setForm({...form, phone: e.target.value})} 
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 block">Preferred Date</label>
                <input 
                  required 
                  type="date" 
                  value={form.date}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all text-sm font-medium text-slate-600" 
                  onChange={(e) => setForm({...form, date: e.target.value})} 
                />
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'sending'}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-green-500/30 transition-all flex justify-center items-center gap-2 mt-4 disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <><FaPaperPlane /> Book via WhatsApp</>
                )}
              </button>
              <p className="text-center text-[10px] text-slate-400 mt-2">You will be redirected to WhatsApp to send the message.</p>
            </form>
          </motion.div>

          {/* Column 3: Map (4 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            className="lg:col-span-4 h-full min-h-[450px] rounded-3xl overflow-hidden shadow-xl border-4 border-white relative group bg-slate-200"
          >
            <iframe
              title="Apna Hospital Location"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
            />
            {/* Map Overlay Badge */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2 pointer-events-none">
              <span className="w-2.5 h-2.5 bg-brand-red rounded-full animate-pulse" />
              <span className="text-xs font-bold text-slate-800">Apna Hospital, Siwan</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}