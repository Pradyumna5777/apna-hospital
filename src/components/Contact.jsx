import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', date: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Dr. Aabha Rani, I would like to book an appointment.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0APreferred Date: ${form.date}`;
    window.open(`https://wa.me/919472518756?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Get in Touch</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center text-xl shrink-0"><FaMapMarkerAlt /></div>
                <div>
                  <h3 className="font-bold text-slate-900">Our Location</h3>
                  <p className="text-slate-600 hindi mt-1">घरमयन मार्केट, गौशाला के सामने, हॉस्पिटल रोड, सिवान (बिहार)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-xl shrink-0"><FaPhoneAlt /></div>
                <div>
                  <h3 className="font-bold text-slate-900">Phone Numbers</h3>
                  <div className="flex flex-col gap-1 mt-1">
                    <a href="tel:9931677685" className="text-slate-600 hover:text-brand-blue font-medium">+91 99316 77685</a>
                    <a href="tel:9472518756" className="text-slate-600 hover:text-brand-blue font-medium">+91 94725 18756</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 text-brand-red rounded-xl flex items-center justify-center text-xl shrink-0"><FaEnvelope /></div>
                <div>
                  <h3 className="font-bold text-slate-900">Email</h3>
                  <a href="mailto:drabharani127@gmail.com" className="text-slate-600 hover:text-brand-blue font-medium mt-1 block">drabharani127@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-50 p-8 rounded-3xl shadow-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <FaWhatsapp className="text-3xl text-green-500" />
              <div>
                <h3 className="text-xl font-bold text-slate-900">WhatsApp Appointment</h3>
                <p className="text-sm text-slate-500">We will confirm your booking via WhatsApp.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1 block">Patient Name</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Enter your name" onChange={(e) => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1 block">Mobile Number</label>
                <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Enter mobile number" onChange={(e) => setForm({...form, phone: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-1 block">Preferred Date</label>
                <input required type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue" onChange={(e) => setForm({...form, date: e.target.value})} />
              </div>
              
              <button type="submit" className="w-full bg-brand-green text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-green-800 transition-all mt-2">
                Book via WhatsApp
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}