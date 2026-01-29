'use client';

import { motion } from 'framer-motion';
import { Users, Heart } from 'lucide-react';
import { PairingType } from '../types';

interface SetupProps {
  onSelect: (type: PairingType) => void;
}

export default function Setup({ onSelect }: SetupProps) {
  const pairings: { type: PairingType; label: string; icon: string }[] = [
    { type: 'M-F', label: 'Male-Female', icon: '♂️♀️' },
    { type: 'F-F', label: 'Female-Female', icon: '♀️♀️' },
    { type: 'M-M', label: 'Male-Male', icon: '♂️♂️' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center glow-accent">
            <Users className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Select Your Couple Type</h2>
          <p className="text-white/80 text-lg">
            Choose your relationship configuration for personalized compatibility analysis
          </p>
        </motion.div>

        <div className="grid gap-4">
          {pairings.map((pairing, index) => (
            <motion.button
              key={pairing.type}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(pairing.type)}
              className="vibrant-card p-8 rounded-2xl hover:border-pink-400/60 hover:bg-white/20 transition-all duration-300 flex items-center justify-between group shadow-lg hover:shadow-pink-500/30"
            >
              <div className="flex items-center gap-6">
                <div className="text-5xl">{pairing.icon}</div>
                <div className="text-left">
                  <div className="text-2xl font-semibold text-white group-hover:text-pink-200 transition-colors">
                    {pairing.label}
                  </div>
                  <div className="text-sm text-white/70 mt-1">
                    {pairing.type === 'M-F' ? '💕 Enhanced Harmony Analysis' : '💖 Perfect Match Formula'}
                  </div>
                </div>
              </div>
              <Heart className="w-8 h-8 text-pink-300 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" />
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
