'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Users } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 mesh-gradient relative overflow-hidden"
    >
      {/* Floating hearts animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { x: 15, duration: 20, delay: 0 },
          { x: 35, duration: 22, delay: 2 },
          { x: 55, duration: 18, delay: 4 },
          { x: 75, duration: 24, delay: 6 },
          { x: 25, duration: 19, delay: 8 },
          { x: 85, duration: 21, delay: 10 },
        ].map((heart, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ y: '100%', x: `${heart.x}%`, opacity: 0.3 }}
            animate={{ 
              y: '-100%',
              x: `${heart.x}%`,
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              delay: heart.delay,
              ease: "linear"
            }}
          >
            <Heart className="w-8 h-8 text-pink-300/30" fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center max-w-4xl relative z-10"
      >
        <div className="mb-8 flex justify-center">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 p-1 glow-accent">
              <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                <Heart className="w-16 h-16 text-pink-100" fill="currentColor" />
              </div>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute -top-2 -right-2"
            >
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </motion.div>
          </motion.div>
        </div>

        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-6 glow-text"
          style={{
            background: 'linear-gradient(135deg, #ff6b9d 0%, #ffd93d 50%, #ff6b9d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          NEXUS
        </motion.h1>
        
        <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-white">
          Couple Compatibility Test
        </h2>
        
        <p className="text-lg md:text-xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
          Discover your <span className="text-pink-300 font-semibold">perfect match score</span> using the Golden Ratio (φ = 1.618) 
          and unique biometric harmony analysis.
        </p>
        
        <p className="text-sm md:text-base text-white/70 mb-12">
          💕 Scientific Love Analysis • ✨ Harmony Mapping • 💖 Relationship Insights
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="px-12 py-5 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 text-white font-bold text-xl rounded-full glow-accent hover:from-pink-300 hover:via-rose-300 hover:to-red-300 transition-all duration-300 shadow-2xl"
        >
          ❤️ Start Compatibility Test
        </motion.button>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            className="vibrant-card p-6 rounded-2xl"
          >
            <div className="text-4xl mb-3">💝</div>
            <div className="text-pink-200 font-bold mb-2 text-lg">Golden Ratio</div>
            <div className="text-white/80">φ = 1.618 Love Formula</div>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            className="vibrant-card p-6 rounded-2xl"
          >
            <div className="text-4xl mb-3">💫</div>
            <div className="text-pink-200 font-bold mb-2 text-lg">Heart Connection</div>
            <div className="text-white/80">Meridian Harmony Analysis</div>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05, y: -5 }}
            className="vibrant-card p-6 rounded-2xl"
          >
            <div className="text-4xl mb-3">🌟</div>
            <div className="text-pink-200 font-bold mb-2 text-lg">Perfect Match</div>
            <div className="text-white/80">85-100% Compatibility</div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
