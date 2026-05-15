import React from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onLoadingComplete }) {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      onAnimationComplete={() => setTimeout(onLoadingComplete, 200)}
      className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-display font-bold tracking-widest uppercase flex items-center gap-2"
        >
          <span className="text-primary">FIT</span>CORP
        </motion.div>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute -bottom-4 left-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(225,29,72,0.8)]"
        />
      </div>
    </motion.div>
  );
}
