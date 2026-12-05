import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaTimes, FaChevronLeft, FaChevronRight, FaCamera } from 'react-icons/fa';

// ── Gallery Data ──
const galleryItems = [
    { id: 1, type: 'image', src: '/images/new.jpeg', category: 'Facility', title: 'Reception' },
  { id: 2, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.02 PM (1).jpeg', category: 'Facility', title: 'Hospital Pharmacy' },
  { id: 3, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.02 PM.jpeg', category: 'Facility', title: 'Hospital Lift' },
  { id: 4, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.03 PM.jpeg', category: 'Facility', title: 'Hospital Pharmacy' },
  { id: 5, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.04 PM (1).jpeg', category: 'Facility', title: 'Patient Room' },
  { id: 7, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.04 PM.jpeg', category: 'Facility', title: 'NICU' },
  { id: 8, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.05 PM.jpeg', category: 'Facility', title: 'Normal Delivery Room' },
  { id: 9, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.06 PM (1).jpeg', category: 'Team', title: 'Consultating Staff' },
  { id: 10, type: 'image', src: '/images/WhatsApp Image 2026-12-01 at 12.35.06 PM.jpeg', category: 'Facility', title: 'Apna Hospital' },
   { 
    id: 11, 
    type: 'video', 
    src: '/images/vid5.mp4', // <-- Put your actual video file in public/videos/
    thumbnail: '/images/img1.jpeg', // <-- The NICU image acts as the cover
    category: 'Facility', 
    title: '' 
  },
   { 
    id: 12, 
    type: 'video', 
    src: '/images/vid2.mp4', // <-- Put your actual video file in public/videos/
    thumbnail: '/images/img4.jpeg', // <-- The NICU image acts as the cover
    category: 'Facility', 
    title: '' 
  },
   { 
    id: 13, 
    type: 'video', 
    src: '/images/vid3.mp4', // <-- Put your actual video file in public/videos/
    thumbnail: '/images/img3.jpeg', // <-- The NICU image acts as the cover
    category: 'Facility', 
    title: '' 
  },
   { 
    id: 14, 
    type: 'video', 
    src: '/images/vid4.mp4', // <-- Put your actual video file in public/videos/
    thumbnail: '/images/img2.jpeg', // <-- The NICU image acts as the cover
    category: 'Facility', 
    title: '' 
  },
   { 
    id: 15, 
    type: 'video', 
    src: '/images/vid1.mp4', // <-- Put your actual video file in public/videos/
    thumbnail: '/images/img5.jpeg', // <-- The NICU image acts as the cover
    category: 'Facility', 
    title: '' 
  },
];

const categories = ['All', 'Facility', 'Team', 'Tour'];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 20 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
};

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const handleNext = (e) => {
    e.stopPropagation();
    const currentIndex = filteredItems.findIndex(i => i.id === selectedMedia.id);
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedMedia(filteredItems[nextIndex]);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const currentIndex = filteredItems.findIndex(i => i.id === selectedMedia.id);
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedMedia(filteredItems[prevIndex]);
  };

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/10 text-brand-red font-bold text-sm mb-4 uppercase tracking-wider">
            <FaCamera /> Our Gallery
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Inside Apna Hospital
          </h2>
          <p className="text-lg text-slate-600">
            Take a look at our modern facilities, dedicated team, and the comfortable environment we provide for every mother.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                filter === cat 
                  ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30 scale-105' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -5 }}
                onClick={() => setSelectedMedia(item)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 bg-slate-100"
              >
                <img 
                  src={item.type === 'video' ? item.thumbnail : item.src} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                {/* 
                  FIXED OVERLAY: 
                  - On mobile (default): Always visible (opacity-100)
                  - On desktop (lg): Hidden (opacity-0) and shows on hover (lg:group-hover:opacity-100)
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-white font-bold text-lg lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </p>
                  <p className="text-white/70 text-sm lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.category}
                  </p>
                </div>

                {/* Video Play Icon */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/40 group-hover:scale-110 group-hover:bg-brand-red transition-all duration-300">
                      <FaPlay className="ml-1" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedMedia(null)}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedMedia(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-brand-red text-white rounded-full flex items-center justify-center transition-colors z-50"
            >
              <FaTimes className="text-xl" />
            </button>

            {/* Prev Button */}
            <button 
              onClick={handlePrev}
              className="absolute left-4 md:left-10 w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-brand-blue rounded-full flex items-center justify-center transition-colors z-50"
            >
              <FaChevronLeft className="text-xl" />
            </button>

            {/* Next Button */}
            <button 
              onClick={handleNext}
              className="absolute right-4 md:right-10 w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-brand-blue rounded-full flex items-center justify-center transition-colors z-50"
            >
              <FaChevronRight className="text-xl" />
            </button>

            {/* Media Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative w-full max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.type === 'video' ? (
                <video 
                  src={selectedMedia.src} 
                  controls 
                  autoPlay 
                  className="w-full h-full max-h-[85vh] object-contain"
                  poster={selectedMedia.thumbnail}
                />
              ) : (
                <img 
                  src={selectedMedia.src} 
                  alt={selectedMedia.title}
                  className="w-full h-full max-h-[85vh] object-contain"
                />
              )}
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="text-xl font-bold">{selectedMedia.title}</h3>
                <p className="text-sm text-white/70">{selectedMedia.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}