import React from 'react';
import { motion } from 'framer-motion';
import { GALLERY } from '../constants/data';

export default function Gallery() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-2"
          >
            Inside FitCorp
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">FACILITY</span>
          </motion.h3>
        </div>

        {/* Masonry Layout Approximation */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`overflow-hidden rounded-sm relative group ${
                index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay" />
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover aspect-square md:aspect-auto transform group-hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
