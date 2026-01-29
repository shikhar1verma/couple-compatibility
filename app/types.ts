export type PairingType = 'M-F' | 'F-F' | 'M-M';

export interface PlayerData {
  name: string;
  age: string;
  height: string;
  meridianVerticality: string;
  pulsePointGirth: string;
}

export interface CompatibilityResult {
  score: number;
  player1: PlayerData;
  player2: PlayerData;
  player1Index: number;
  player2Index: number;
}
