'use client';
import { create } from 'zustand';

export type Weather = 'GOLDEN HOUR' | 'AFTER DARK' | 'RAIN';
type GameStore = {
  weather: Weather; paused: boolean; inCar: boolean; speed: number; quality: 'HIGH' | 'BALANCED' | 'LOW';
  setWeather: (weather: Weather) => void; setPaused: (paused: boolean) => void; setInCar: (inCar: boolean) => void;
  setSpeed: (speed: number) => void; setQuality: (quality: GameStore['quality']) => void;
};
export const useGameStore = create<GameStore>((set) => ({
  weather: 'GOLDEN HOUR', paused: false, inCar: false, speed: 0, quality: 'HIGH',
  setWeather: (weather) => set({ weather }), setPaused: (paused) => set({ paused }), setInCar: (inCar) => set({ inCar }),
  setSpeed: (speed) => set({ speed }), setQuality: (quality) => set({ quality }),
}));
