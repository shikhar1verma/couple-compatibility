'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function Scanner() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-32 h-32 mx-auto mb-6 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 rounded-full blur-xl opacity-60" />
            <Heart className="w-full h-full text-pink-300 relative z-10" fill="currentColor" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            💕 Analyzing Your Love Match
          </h2>
          
          <p className="text-white/80 mb-8 text-lg">
            Calculating compatibility using the Golden Ratio formula...
          </p>
        </motion.div>

        <div className="relative h-3 bg-white/10 rounded-full overflow-hidden mb-12 shadow-inner">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-lg"
          />
        </div>

        <div className="space-y-4 text-left max-w-md mx-auto">
          {[
            { icon: '💝', text: 'Mapping Heart-Line Meridian signatures...' },
            { icon: '✨', text: 'Calculating Golden Ratio (φ = 1.618) alignment...' },
            { icon: '💫', text: 'Analyzing Pulse-Point Girth resonance...' },
            { icon: '💖', text: 'Computing relationship compatibility index...' },
            { icon: '🌟', text: 'Generating your perfect match score...' }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.8, duration: 0.5 }}
              className="flex items-center gap-4 text-white/90 text-base vibrant-card p-4 rounded-xl"
            >
              <div className="text-2xl">{item.icon}</div>
              <div>{item.text}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
