import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES } from '../constants/data';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">UNRIVALED <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">EXCELLENCE</span></h3>
            <p className="text-gray-400 text-lg">We provide everything you need to surpass your limits and achieve the impossible.</p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="glass p-8 rounded-sm hover:border-primary/50 transition-colors duration-300 group relative overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300 z-0" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-surface border border-white/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:shadow-[0_0_15px_rgba(225,29,72,0.5)]">
                    <Icon className="text-white group-hover:text-primary transition-colors duration-300" size={28} />
                  </div>
                  <h4 className="text-xl font-bold mb-3 font-display tracking-wide">{feature.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
