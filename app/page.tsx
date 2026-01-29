'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Setup from './components/Setup';
import Wizard from './components/Wizard';
import Scanner from './components/Scanner';
import Results from './components/Results';
import { PairingType, PlayerData, CompatibilityResult } from './types';
import { calculateCompatibilityScore } from './utils';

type AppState = 'hero' | 'setup' | 'player1' | 'player2' | 'scanning' | 'results';

export default function Home() {
  const [state, setState] = useState<AppState>('hero');
  const [pairingType, setPairingType] = useState<PairingType>('M-F');
  const [player1Data, setPlayer1Data] = useState<PlayerData | null>(null);
  const [player2Data, setPlayer2Data] = useState<PlayerData | null>(null);
  const [result, setResult] = useState<CompatibilityResult | null>(null);

  useEffect(() => {
    if (state === 'scanning') {
      const timer = setTimeout(() => {
        if (player1Data && player2Data) {
          const { score, player1Index, player2Index } = calculateCompatibilityScore(
            player1Data,
            player2Data,
            pairingType
          );
          
          setResult({
            score,
            player1: player1Data,
            player2: player2Data,
            player1Index,
            player2Index,
          });
          
          setState('results');
        }
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state, player1Data, player2Data, pairingType]);

  const handleStart = () => {
    setState('setup');
  };

  const handlePairingSelect = (type: PairingType) => {
    setPairingType(type);
    setState('player1');
  };

  const handlePlayer1Complete = (data: PlayerData) => {
    setPlayer1Data(data);
    setState('player2');
  };

  const handlePlayer2Complete = (data: PlayerData) => {
    setPlayer2Data(data);
    setState('scanning');
  };

  const handleReset = () => {
    setState('hero');
    setPairingType('M-F');
    setPlayer1Data(null);
    setPlayer2Data(null);
    setResult(null);
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-pink-400/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-500/30 via-transparent to-transparent" />
      
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {state === 'hero' && <Hero key="hero" onStart={handleStart} />}
          {state === 'setup' && <Setup key="setup" onSelect={handlePairingSelect} />}
          {state === 'player1' && (
            <Wizard
              key="player1"
              playerNumber={1}
              onComplete={handlePlayer1Complete}
              onBack={() => setState('setup')}
            />
          )}
          {state === 'player2' && (
            <Wizard
              key="player2"
              playerNumber={2}
              onComplete={handlePlayer2Complete}
              onBack={() => setState('player1')}
            />
          )}
          {state === 'scanning' && <Scanner key="scanning" />}
          {state === 'results' && result && (
            <Results key="results" result={result} onReset={handleReset} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
