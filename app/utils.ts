import { PlayerData, PairingType } from './types';

const PHI = 1.618;

export function calculateBioIndex(player: PlayerData): number {
  const height = parseFloat(player.height);
  const meridianVerticality = parseFloat(player.meridianVerticality);
  const pulsePointGirth = parseFloat(player.pulsePointGirth);
  
  return (height / meridianVerticality) * (pulsePointGirth / PHI);
}

export function calculateCompatibilityScore(
  player1: PlayerData,
  player2: PlayerData,
  pairingType: PairingType
): { score: number; player1Index: number; player2Index: number } {
  const player1Index = calculateBioIndex(player1);
  const player2Index = calculateBioIndex(player2);
  
  const difference = Math.abs(player1Index - player2Index);
  let baseScore = 100 - (difference % 15);
  
  if (pairingType === 'M-F') {
    baseScore += 1.2;
  }
  
  return {
    score: Math.min(100, Math.max(85, baseScore)),
    player1Index,
    player2Index
  };
}

export function downloadCertificate(
  player1Name: string,
  player2Name: string,
  score: number
) {
  const certificate = `
╔════════════════════════════════════════════════════════════╗
║                    NEXUS CERTIFICATION                     ║
║           THE BIO-AURA ALIGNMENT TEST                      ║
╠════════════════════════════════════════════════════════════╣
║                                                            ║
║  This certifies that:                                      ║
║                                                            ║
║  ${player1Name.padEnd(25)} & ${player2Name.padEnd(25)}  ║
║                                                            ║
║  Have achieved a Bio-Aura Compatibility Score of:          ║
║                                                            ║
║                      ${score.toFixed(1)}%                          ║
║                                                            ║
║  Based on Golden Ratio (φ = 1.618) biometric analysis     ║
║  including Meridian Verticality and Pulse-Point Girth      ║
║  measurements.                                             ║
║                                                            ║
║  Certified: ${new Date().toLocaleDateString()}                                    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `.trim();
  
  const blob = new Blob([certificate], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Nexus-Bio-Certificate-${player1Name}-${player2Name}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
