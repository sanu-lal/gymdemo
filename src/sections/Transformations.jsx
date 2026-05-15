import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TRANSFORMATIONS = [
  {
    name: "Alex M.",
    duration: "6 Months",
    weight: "-15kg",
    imageBefore: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop", // placeholder
    imageAfter: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop", // placeholder
    quote: "FitCorp changed my life. The trainers pushed me past my limits."
  },
  {
    name: "Sarah J.",
    duration: "8 Months",
    weight: "+5kg Muscle",
    imageBefore: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop", // placeholder
    imageAfter: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop", // placeholder
    quote: "I never thought I could be this strong. Best decision ever."
  }
];

export default function Transformations() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TRANSFORMATIONS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-2"
          >
            Real Results
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            CLIENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">TRANSFORMATIONS</span>
          </motion.h3>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-surface border border-white/10 rounded-sm p-4 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                
                {/* Images */}
                <div className="flex gap-4 h-64 md:h-96">
                  <div className="w-1/2 relative group rounded-sm overflow-hidden border border-white/5">
                    <img src={TRANSFORMATIONS[currentIndex].imageBefore} alt="Before" className="w-full h-full object-cover grayscale opacity-70" />
                    <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 text-xs font-bold uppercase text-white/80 rounded-sm backdrop-blur-sm">Before</div>
                  </div>
                  <div className="w-1/2 relative group rounded-sm overflow-hidden border-2 border-primary/30 shadow-[0_0_20px_rgba(225,29,72,0.2)]">
                    <img src={TRANSFORMATIONS[currentIndex].imageAfter} alt="After" className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 bg-primary px-2 py-1 text-xs font-bold uppercase text-white rounded-sm">After</div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col justify-center">
                  <h4 className="text-3xl font-display font-bold mb-2">{TRANSFORMATIONS[currentIndex].name}</h4>
                  <div className="flex gap-4 mb-6">
                    <span className="text-primary font-medium bg-primary/10 px-3 py-1 rounded-sm text-sm">{TRANSFORMATIONS[currentIndex].duration}</span>
                    <span className="text-white font-medium bg-white/10 px-3 py-1 rounded-sm text-sm">{TRANSFORMATIONS[currentIndex].weight}</span>
                  </div>
                  <blockquote className="text-gray-400 italic text-lg leading-relaxed mb-8 border-l-2 border-primary/50 pl-4">
                    "{TRANSFORMATIONS[currentIndex].quote}"
                  </blockquote>
                  
                  {/* Controls */}
                  <div className="flex gap-4 mt-auto">
                    <button onClick={prev} className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors rounded-sm text-white">
                      ←
                    </button>
                    <button onClick={next} className="w-12 h-12 border border-primary flex items-center justify-center bg-primary/10 hover:bg-primary transition-colors rounded-sm text-white">
                      →
                    </button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
