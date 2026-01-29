'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Ruler, Hand, Activity, ArrowRight, ArrowLeft, HelpCircle } from 'lucide-react';
import { PlayerData } from '../types';
import GuideModal from './GuideModal';

interface WizardProps {
  playerNumber: 1 | 2;
  onComplete: (data: PlayerData) => void;
  onBack?: () => void;
}

export default function Wizard({ playerNumber, onComplete, onBack }: WizardProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<PlayerData>({
    name: '',
    age: '',
    height: '',
    meridianVerticality: '',
    pulsePointGirth: '',
  });
  const [showGuide, setShowGuide] = useState(false);
  const [guideContent, setGuideContent] = useState({ title: '', description: '', imagePath: '' });

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(data);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else if (onBack) {
      onBack();
    }
  };

  const showHeightGuide = () => {
    setGuideContent({
      title: 'Measuring Your Height',
      description: 'Stand against a flat wall with your heels together and back straight.\n\nPlace a flat object (like a book) on top of your head, parallel to the floor.\n\nMark the point where the object touches the wall.\n\nMeasure from the floor to the mark in centimeters (cm).',
      imagePath: '📏 Stand straight | Back to wall | Measure to mark'
    });
    setShowGuide(true);
  };

  const showMeridianGuide = () => {
    setGuideContent({
      title: 'The Heart-Line Meridian (4th Digit)',
      description: 'The 4th digit is your ring finger - known in ancient texts as the "Vena Amoris" or Vein of Love.\n\nPlace your hand flat on a surface.\n\nMeasure from the base crease (where finger meets palm) to the tip of your ring finger.\n\nUse a flexible ruler or measuring tape. Record in centimeters (cm).',
      imagePath: '✋ Base crease → Fingertip | Use flexible ruler'
    });
    setShowGuide(true);
  };

  const showPulsePointGuide = () => {
    setGuideContent({
      title: 'Pulse-Point Girth Measurement',
      description: 'To capture the biometric resonance accurately:\n\n1. Take a thin strip of paper (receipt paper works well)\n\n2. Wrap it snugly around the BASE of your Heart-Line Meridian (4th digit/ring finger)\n\n3. Mark the exact point where the paper overlaps with a fine-point pen\n\n4. Lay the paper flat and measure the distance between the marks\n\n5. Record the measurement in MILLIMETERS (mm) for precision',
      imagePath: '📄 Paper strip → Wrap base → Mark → Measure (mm)'
    });
    setShowGuide(true);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return data.name.trim() !== '' && data.age.trim() !== '' && parseInt(data.age) > 0;
      case 2:
        return data.height.trim() !== '' && parseFloat(data.height) > 0;
      case 3:
        return data.meridianVerticality.trim() !== '' && parseFloat(data.meridianVerticality) > 0;
      case 4:
        return data.pulsePointGirth.trim() !== '' && parseFloat(data.pulsePointGirth) > 0;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mb-4">
            <h2 className="text-2xl font-bold text-white">
              Partner {playerNumber} Profile
            </h2>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-3 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-gradient-to-r from-pink-400 to-rose-400 w-16 shadow-lg shadow-pink-500/50' : 'bg-white/30 w-10'
                }`}
              />
            ))}
          </div>
          <p className="text-white/80 mt-3 text-base font-medium">Step {step} of {totalSteps}</p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="vibrant-card rounded-3xl p-8 shadow-2xl"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Basic Information</h3>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={data.name}
                    onChange={(e) => setData({ ...data, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={data.age}
                    onChange={(e) => setData({ ...data, age: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-colors"
                    placeholder="Enter your age"
                    min="1"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center">
                      <Ruler className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white">Height Measurement</h3>
                  </div>
                  <button
                    onClick={showHeightGuide}
                    className="flex items-center gap-2 text-pink-300 hover:text-pink-200 transition-colors text-sm font-medium"
                  >
                    <HelpCircle className="w-5 h-5" />
                    View Guide
                  </button>
                </div>

                <div className="bg-pink-500/10 border border-pink-400/30 rounded-xl p-4 mb-4">
                  <p className="text-sm text-pink-200">
                    <strong>Tip:</strong> Stand straight against a wall for the most accurate measurement.
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={data.height}
                    onChange={(e) => setData({ ...data, height: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-colors"
                    placeholder="e.g., 175"
                    step="0.1"
                    min="0"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center">
                      <Hand className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white">Meridian Verticality</h3>
                  </div>
                  <button
                    onClick={showMeridianGuide}
                    className="flex items-center gap-2 text-pink-300 hover:text-pink-200 transition-colors text-sm font-medium"
                  >
                    <HelpCircle className="w-5 h-5" />
                    View Guide
                  </button>
                </div>

                <div className="bg-purple-500/10 border border-purple-400/30 rounded-xl p-4 mb-4">
                  <p className="text-sm text-purple-200">
                    <strong>Scientific Note:</strong> The 4th digit (ring finger) contains the Vena Amoris - the "Vein of Love" that connects directly to the heart.
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Heart-Line Meridian Length (4th Digit) - cm
                  </label>
                  <input
                    type="number"
                    value={data.meridianVerticality}
                    onChange={(e) => setData({ ...data, meridianVerticality: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-colors"
                    placeholder="e.g., 7.5"
                    step="0.1"
                    min="0"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center">
                      <Activity className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white">Pulse-Point Girth</h3>
                  </div>
                  <button
                    onClick={showPulsePointGuide}
                    className="flex items-center gap-2 text-pink-300 hover:text-pink-200 transition-colors text-sm font-medium"
                  >
                    <HelpCircle className="w-5 h-5" />
                    View Guide
                  </button>
                </div>

                <div className="bg-rose-500/10 border border-rose-400/30 rounded-xl p-4 mb-4">
                  <p className="text-sm text-rose-200">
                    <strong>Critical Measurement:</strong> This captures your bio-resonance signature for compatibility analysis.
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Pulse-Point Girth (Base of 4th Digit) - mm
                  </label>
                  <input
                    type="number"
                    value={data.pulsePointGirth}
                    onChange={(e) => setData({ ...data, pulsePointGirth: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-colors"
                    placeholder="e.g., 52"
                    step="0.1"
                    min="0"
                  />
                  <p className="text-xs text-white/40 mt-2">
                    💡 Use a thin paper strip wrapped around the base. Measure in millimeters.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePrev}
                className="flex-1 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors flex items-center justify-center gap-2 border border-white/20"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </motion.button>
              
              <motion.button
                whileHover={{ scale: isStepValid() ? 1.02 : 1 }}
                whileTap={{ scale: isStepValid() ? 0.98 : 1 }}
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`flex-1 py-3 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 ${
                  isStepValid()
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white hover:from-pink-300 hover:to-rose-300 shadow-lg shadow-pink-500/30'
                    : 'bg-white/10 text-white/40 cursor-not-allowed border border-white/20'
                }`}
              >
                {step === totalSteps ? 'Complete' : 'Next'}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <GuideModal
        isOpen={showGuide}
        onClose={() => setShowGuide(false)}
        title={guideContent.title}
        description={guideContent.description}
        imagePath={guideContent.imagePath}
      />
    </div>
  );
}
