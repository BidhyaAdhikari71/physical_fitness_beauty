import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" } }),
};

// Using Unsplash placeholder images. Replace src values with your local imports:
// import img1 from "../assets/images/img1.jpg"; etc.
const IMAGES = [
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80", label: "Training Floor" },
  { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80", label: "Personal Training" },
  { src: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80", label: "Weight Room" },
  { src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80", label: "Cardio Zone" },
  { src: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80", label: "Yoga Studio" },
  { src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80", label: "Group Classes" },
  { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80", label: "Strength Training" },
];

// To use your own images, replace the above array with:
// import img1 from "../assets/images/img1.jpg";
// ... etc, then:
// const IMAGES = [
//   { src: img1, label: "Training Floor" },
//   ...
// ];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="bg-[#0a0a0a] text-white pt-20">
      {/* Header */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-red-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
            Visual Tour
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-none mb-6"
            style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif" }}
          >
            OUR<br /><span className="text-red-500">FACILITY</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-gray-400 max-w-xl">
            A visual tour of our facility, classes, and member highlights.
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20 max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
              onClick={() => setSelected(img)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center">
                  <ZoomIn size={28} className="text-white mx-auto mb-2" />
                  <p className="text-white text-sm font-bold tracking-wide">{img.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Book tour */}
      <section className="py-16 bg-[#0d0d0d] border-t border-white/5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-6 text-center"
        >
          <h2 className="text-3xl font-black mb-4">BOOK A GUIDED TOUR</h2>
          <p className="text-gray-400 mb-8">
            Prefer to see the space in person? We'll walk you through our programming and services that fit your goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded font-black tracking-wide transition-all"
          >
            SCHEDULE A VISIT
          </a>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-red-400 transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selected.src}
              alt={selected.label}
              className="max-w-4xl max-h-[80vh] w-full object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="text-white font-bold tracking-wide">{selected.label}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
