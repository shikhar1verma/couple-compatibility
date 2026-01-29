'use client';

import { motion } from 'framer-motion';
import { Heart, Download, RotateCcw, Sparkles } from 'lucide-react';
import { CompatibilityResult } from '../types';
import { downloadCertificate } from '../utils';

interface ResultsProps {
  result: CompatibilityResult;
  onReset: () => void;
}

export default function Results({ result, onReset }: ResultsProps) {
  const handleDownload = () => {
    downloadCertificate(result.player1.name, result.player2.name, result.score);
  };

  const getScoreColor = (score: number) => {
    if (score >= 95) return 'text-pink-300';
    if (score >= 90) return 'text-rose-300';
    return 'text-red-300';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 95) return '💕 Exceptional Love Match!';
    if (score >= 90) return '💖 Strong Relationship Harmony';
    return '💝 Beautiful Compatibility';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 py-12"
    >
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 360]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 mx-auto mb-6 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur-2xl opacity-60" />
            <Heart className="w-full h-full text-pink-300 relative z-10" fill="currentColor" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            🎉 Your Compatibility Results!
          </h2>
          
          <div className="inline-block bg-gradient-to-r from-pink-500/20 to-rose-500/20 backdrop-blur-sm px-8 py-4 rounded-full border-2 border-pink-400/40 shadow-lg">
            <p className="text-pink-200 font-bold text-lg">
              {getScoreMessage(result.score)}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="vibrant-card rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/10 to-rose-400/10 animate-pulse" />
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-6 mb-8">
                <div className="text-3xl font-semibold text-pink-200">{result.player1.name.split(' ')[0]}</div>
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-12 h-12 text-pink-400" fill="currentColor" />
                </motion.div>
                <div className="text-3xl font-semibold text-pink-200">{result.player2.name.split(' ')[0]}</div>
              </div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className={`text-8xl md:text-9xl font-bold mb-4 glow-text ${getScoreColor(result.score)}`}
              >
                {result.score.toFixed(1)}%
              </motion.div>
              
              <p className="text-xl text-white/80">Compatibility Score</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="vibrant-card rounded-3xl p-8 mb-8 shadow-xl"
        >
          <h3 className="text-3xl font-bold mb-6 text-white flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center text-2xl">
              📊
            </div>
            Compatibility Profile
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-4 text-sm font-semibold text-pink-300">Metric</th>
                  <th className="py-4 px-4 text-sm font-semibold text-pink-300">{result.player1.name}</th>
                  <th className="py-4 px-4 text-sm font-semibold text-pink-300">{result.player2.name}</th>
                </tr>
              </thead>
              <tbody className="text-white/80">
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4 font-medium text-white/60">Age</td>
                  <td className="py-3 px-4">{result.player1.age} years</td>
                  <td className="py-3 px-4">{result.player2.age} years</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4 font-medium text-white/60">Height</td>
                  <td className="py-3 px-4">{result.player1.height} cm</td>
                  <td className="py-3 px-4">{result.player2.height} cm</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 px-4 font-medium text-white/60">Meridian Verticality</td>
                  <td className="py-3 px-4">{result.player1.meridianVerticality} cm</td>
                  <td className="py-3 px-4">{result.player2.meridianVerticality} cm</td>
                </tr>
                <tr className="border-b border-white/5 bg-pink-400/10">
                  <td className="py-3 px-4 font-medium text-pink-300">Pulse-Point Girth ⭐</td>
                  <td className="py-3 px-4 font-semibold">{result.player1.pulsePointGirth} mm</td>
                  <td className="py-3 px-4 font-semibold">{result.player2.pulsePointGirth} mm</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-white/60">Bio-Index (φ-adjusted)</td>
                  <td className="py-3 px-4 text-sm font-mono">{result.player1Index.toFixed(3)}</td>
                  <td className="py-3 px-4 text-sm font-mono">{result.player2Index.toFixed(3)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-5 bg-pink-500/10 border border-pink-400/30 rounded-xl">
            <p className="text-sm text-pink-200">
              <strong>Note:</strong> The Pulse-Point Girth (highlighted) represents the circumference at the base of the 4th digit (Heart-Line Meridian), 
              measured in millimeters. This biometric marker is crucial for calculating Golden Ratio alignment.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownload}
            className="flex-1 py-4 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 text-white font-bold text-lg rounded-xl hover:from-pink-300 hover:via-rose-300 hover:to-red-300 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-pink-500/30 glow-accent"
          >
            <Download className="w-5 h-5" />
            Download Bio-Certificate
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onReset}
            className="flex-1 sm:flex-none py-4 px-8 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border-2 border-white/20"
          >
            <RotateCcw className="w-5 h-5" />
            New Analysis
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
