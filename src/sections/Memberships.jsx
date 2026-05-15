import React from 'react';
import { motion } from 'framer-motion';
import { PRICING } from '../constants/data';
import { Check } from 'lucide-react';

export default function Memberships() {
  return (
    <section id="membership" className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-2"
          >
            Join The Elite
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            MEMBERSHIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">PLANS</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative glass p-8 rounded-sm border ${
                plan.popular 
                ? 'border-primary shadow-[0_0_30px_rgba(225,29,72,0.15)] transform md:-translate-y-4' 
                : 'border-white/10 hover:border-white/30'
              } transition-all duration-300 flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h4 className="text-2xl font-display font-bold mb-2">{plan.name}</h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-display font-bold text-primary">${plan.price}</span>
                <span className="text-gray-400">/{plan.period}</span>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={20} className="text-primary shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 font-bold uppercase tracking-wider text-sm rounded-sm transition-all ${
                  plan.popular 
                  ? 'bg-primary hover:bg-rose-700 text-white shadow-[0_0_15px_rgba(225,29,72,0.4)]' 
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
