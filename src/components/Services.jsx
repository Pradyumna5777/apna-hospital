import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const services = [
  {
    title: 'गर्भावस्था की देखभाल',
    enTitle: 'Pregnancy Care',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'सामान्य प्रसव',
    enTitle: 'Normal Delivery',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'सिजेरियन डिलीवरी',
    enTitle: 'C-Section',
    image: 'https://images.unsplash.com/photo-1590105577767-e21a1067899f?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'उच्च जोखिम गर्भावस्था प्रबंधन',
    enTitle: 'High-Risk Pregnancy',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'बांझपन की जाँच एवं उपचार',
    enTitle: 'Infertility Treatment',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'मासिक धर्म संबंधी विकारों का उपचार',
    enTitle: 'Menstrual Disorders',
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'किशोरावस्था एवं रजोनिवृत्ति देखभाल',
    enTitle: 'Adolescent & Menopause',
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'परिवार नियोजन एवं गर्भनिरोधक सलाह',
    enTitle: 'Family Planning',
    image: 'https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'लेप्रोस्कोपिक सर्जरी',
    enTitle: 'Laparoscopic Surgery',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'गर्भपात (MTP)',
    enTitle: 'Medical Termination',
    image: 'https://images.unsplash.com/photo-1776278515592-08b921859c20?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 }
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-brand-green/5 -skew-y-3 origin-top-left -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 text-brand-green font-bold text-sm mb-4 uppercase tracking-wider">
            Our Specialties
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue mb-6 hindi">
           Services
          </h2>
          <p className="text-lg text-slate-600">
            Comprehensive Obstetrics, Gynecology & Fertility care under one roof, delivered with compassion and advanced medical technology.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, i) => (
            <motion.div 
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(22,101,52,0.15)] transition-all duration-300 border border-slate-100 flex flex-col"
            >
              {/* Image Section */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                <img 
                  src={service.image} 
                  alt={service.enTitle}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Gradient Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                
                {/* English Subtitle on Image */}
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-white font-bold text-sm tracking-wide uppercase">
                    {service.enTitle}
                  </p>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-white relative">
                {/* Floating Icon */}
                <div className="absolute -top-6 right-6 w-12 h-12 rounded-2xl bg-brand-green text-white flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform duration-300">
                  <FaCheckCircle className="text-xl" />
                </div>

                <h3 className="hindi font-bold text-xl text-slate-800 leading-snug pr-10">
                  {service.title}
                </h3>
                
                <div className="mt-4 flex items-center text-brand-green font-semibold text-sm group-hover:text-brand-blue transition-colors">
                  <span>Expert Care</span>
                  
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}