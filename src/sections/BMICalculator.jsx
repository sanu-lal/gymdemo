import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) setStatus('Underweight');
      else if (bmiValue >= 18.5 && bmiValue < 24.9) setStatus('Normal Weight');
      else if (bmiValue >= 25 && bmiValue < 29.9) setStatus('Overweight');
      else setStatus('Obesity');
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Health Check</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">CALCULATE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">BMI</span></h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Body Mass Index (BMI) is a simple calculation using a person's height and weight. The formula is BMI = kg/m². It's a useful measure of overweight and obesity.
            </p>

            <form onSubmit={calculateBMI} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 75"
                    className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="e.g. 180"
                    className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-wider rounded-sm hover:bg-rose-700 transition-colors shadow-[0_0_15px_rgba(225,29,72,0.3)]"
              >
                Calculate Now
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-sm relative"
          >
            {bmi ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <p className="text-gray-400 uppercase tracking-widest text-sm mb-4">Your Result</p>
                <div className="text-7xl font-display font-bold text-white mb-4 text-glow">{bmi}</div>
                <p className="text-2xl font-medium text-primary mb-2">{status}</p>
                <p className="text-gray-400 text-sm">
                  *This is a generic calculation and not a substitute for medical advice.
                </p>
              </motion.div>
            ) : (
              <div className="text-center py-16 text-gray-500">
                <div className="w-24 h-24 mx-auto border-4 border-white/5 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl font-display text-white/20">?</span>
                </div>
                <p>Enter your details to see your result.</p>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
