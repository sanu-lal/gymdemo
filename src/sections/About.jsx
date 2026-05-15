import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">About FitCorp</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              MORE THAN JUST A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">GYM FACILITY</span>
            </h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Founded on the principles of discipline and elite performance, FitCorp provides an unmatched environment for those serious about their fitness journey. We blend raw iron with modern technology.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Our community is built by athletes, for athletes. Whether you're aiming to lift heavier, run faster, or simply build a healthier lifestyle, we provide the tools and expertise to get you there.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-display font-bold text-white">10+</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-display font-bold text-white">5k+</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Active Members</p>
              </div>
            </div>
            
            <button className="flex items-center gap-2 text-primary font-semibold hover:text-rose-400 transition-colors uppercase tracking-widest text-sm group">
              Read Our Full Story
              <span className="transform group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </motion.div>
          
          {/* Image Reveal */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm relative z-10 group">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Decorative block */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-background border border-white/10 z-0 hidden md:block" />
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-primary/30 z-0 hidden md:block" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
