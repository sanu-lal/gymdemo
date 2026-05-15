import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Michael R.",
    role: "Athlete",
    content: "The equipment is top tier, but the community is what keeps me coming back. Best gym in the city.",
    rating: 5
  },
  {
    name: "Jessica T.",
    role: "Fitness Enthusiast",
    content: "I've been to many luxury gyms, but FitCorp strikes the perfect balance between raw training and premium aesthetics.",
    rating: 5
  },
  {
    name: "David K.",
    role: "Powerlifter",
    content: "They have everything a serious lifter needs. The trainers actually know what they are talking about.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">WHAT MEMBERS <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">SAY</span></h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass p-8 rounded-sm hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="mt-auto">
                <h4 className="font-display font-bold text-white text-lg">{testimonial.name}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
