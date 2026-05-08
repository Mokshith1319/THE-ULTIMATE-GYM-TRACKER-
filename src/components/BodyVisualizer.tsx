import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BodyVisualizerProps {
  onStateChange: (weight: number, bf: number) => void;
}

export function BodyVisualizer({ onStateChange }: BodyVisualizerProps) {
  const [weight, setWeight] = useState(70);
  const [bodyFat, setBodyFat] = useState(15);

  // Calculate visual scale.
  // Base scale at 70kg is 1.0. Increases width based on body fat and weight.
  const scaleX = 1 + ((weight - 70) * 0.005) + ((bodyFat - 15) * 0.01);
  const scaleY = 1 + ((weight - 70) * 0.002);

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const w = parseInt(e.target.value);
    setWeight(w);
    onStateChange(w, bodyFat);
  };

  const handleBfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const bf = parseInt(e.target.value);
    setBodyFat(bf);
    onStateChange(weight, bf);
  };

  return (
    <div className="bg-darker p-4 rounded-xl border border-gray mb-6">
      <h3 className="font-bebas text-xl text-neon mb-4 tracking-wider text-center">CURRENT PHYSIQUE</h3>

      <div className="flex justify-center mb-8 relative h-48">
        {/* Simple SVG Avatar that scales based on state */}
        <motion.div
          className="absolute bottom-0 origin-bottom"
          animate={{ scaleX: Math.max(0.7, scaleX), scaleY: Math.max(0.8, scaleY) }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <svg width="100" height="180" viewBox="0 0 100 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="20" r="15" fill="#E8FF00"/>
            {/* Torso */}
            <path d="M30 40 Q50 35 70 40 L75 90 Q50 100 25 90 Z" fill="#888888"/>
            {/* Arms */}
            <path d="M25 45 Q10 70 15 95" stroke="#888888" strokeWidth="8" strokeLinecap="round"/>
            <path d="M75 45 Q90 70 85 95" stroke="#888888" strokeWidth="8" strokeLinecap="round"/>
            {/* Legs */}
            <path d="M35 95 L30 170" stroke="#888888" strokeWidth="10" strokeLinecap="round"/>
            <path d="M65 95 L70 170" stroke="#888888" strokeWidth="10" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm text-light-gray font-bold uppercase mb-1">
            <span>Weight (kg)</span>
            <span className="text-white">{weight} kg</span>
          </div>
          <input
            type="range" min="40" max="150" value={weight} onChange={handleWeightChange}
            className="w-full accent-neon"
          />
        </div>
        <div>
          <div className="flex justify-between text-sm text-light-gray font-bold uppercase mb-1">
            <span>Body Fat %</span>
            <span className="text-white">{bodyFat}%</span>
          </div>
          <input
            type="range" min="5" max="40" value={bodyFat} onChange={handleBfChange}
            className="w-full accent-neon"
          />
        </div>
      </div>
    </div>
  );
}
