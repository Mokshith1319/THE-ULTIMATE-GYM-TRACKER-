import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import type { FoodItem } from '../types';
import { motion } from 'framer-motion';

const MOCK_DB: Record<string, FoodItem> = {
  chicken: {
    id: '1',
    name: 'Chicken Breast (100g)',
    calories: 165,
    protein: 31,
    carbs: 0,
    fats: 3.6,
    fiber: 0,
    gymRating: 'S-Tier Muscle Builder',
    bestEatingTime: 'Post-Workout',
    coachTip: 'Great for lean protein, avoid heavy oils when cooking.'
  },
  paneer: {
    id: '2',
    name: 'Paneer (100g)',
    calories: 265,
    protein: 18,
    carbs: 1.2,
    fats: 20,
    fiber: 0,
    gymRating: 'A-Tier Vegetarian Protein',
    bestEatingTime: 'Dinner / Before Bed',
    coachTip: 'Slow digesting casein protein, perfect before sleep.'
  },
  oats: {
    id: '3',
    name: 'Oats (50g)',
    calories: 190,
    protein: 6.5,
    carbs: 33,
    fats: 3.5,
    fiber: 5,
    gymRating: 'A-Tier Complex Carbs',
    bestEatingTime: 'Pre-Workout / Breakfast',
    coachTip: 'Excellent sustained energy for heavy lifts.'
  },
  whey: {
    id: '4',
    name: 'Whey Protein (1 Scoop)',
    calories: 120,
    protein: 24,
    carbs: 3,
    fats: 1.5,
    fiber: 0,
    gymRating: 'S-Tier Recovery',
    bestEatingTime: 'Immediately Post-Workout',
    coachTip: 'Fast absorbing, pairs well with a fast carb like a banana.'
  }
};

interface FoodSearchProps {
  onAddFood: (food: FoodItem) => void;
}

export function FoodSearch({ onAddFood }: FoodSearchProps) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<FoodItem | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const key = query.toLowerCase().trim();
    if (MOCK_DB[key]) {
      setResult(MOCK_DB[key]);
    } else {
      // Create a generic mock if not in DB
      setResult({
        id: Math.random().toString(),
        name: query,
        calories: Math.floor(Math.random() * 300) + 50,
        protein: Math.floor(Math.random() * 30),
        carbs: Math.floor(Math.random() * 50),
        fats: Math.floor(Math.random() * 20),
        fiber: Math.floor(Math.random() * 10),
        gymRating: 'B-Tier General',
        bestEatingTime: 'Anytime',
        coachTip: 'Track your macros and fit it in your daily goals!'
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4"
    >
      <h1 className="text-3xl font-bebas text-neon mb-4 tracking-wider">FOOD SEARCH</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-light-gray w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type any food (chicken, paneer, oats...)"
            className="w-full bg-gray text-white p-3 pl-10 rounded-lg outline-none focus:ring-2 focus:ring-neon transition-all"
          />
        </div>
        <button type="submit" className="bg-neon text-dark font-bold px-6 rounded-lg uppercase tracking-wider hover:bg-white transition-colors">
          Search
        </button>
      </form>

      {result && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gray rounded-xl p-5 border border-darker shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-neon"></div>

          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold font-bebas tracking-wide">{result.name}</h2>
              <div className="text-neon text-sm uppercase font-bold mt-1 tracking-wider">{result.gymRating}</div>
            </div>
            <button
              onClick={() => onAddFood(result)}
              className="flex items-center gap-1 bg-darker hover:bg-neon hover:text-dark text-white px-3 py-2 rounded transition-colors text-sm font-bold uppercase"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-6">
            <div className="bg-darker p-3 rounded text-center">
              <div className="text-sm text-light-gray uppercase">Cal</div>
              <div className="font-bold text-xl">{result.calories}</div>
            </div>
            <div className="bg-darker p-3 rounded text-center border-b-2 border-blue-500">
              <div className="text-sm text-light-gray uppercase">Pro</div>
              <div className="font-bold text-xl">{result.protein}g</div>
            </div>
            <div className="bg-darker p-3 rounded text-center border-b-2 border-green-500">
              <div className="text-sm text-light-gray uppercase">Carb</div>
              <div className="font-bold text-xl">{result.carbs}g</div>
            </div>
            <div className="bg-darker p-3 rounded text-center border-b-2 border-yellow-500">
              <div className="text-sm text-light-gray uppercase">Fat</div>
              <div className="font-bold text-xl">{result.fats}g</div>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex gap-2">
              <span className="text-light-gray w-24">Fiber:</span>
              <span className="font-bold">{result.fiber}g</span>
            </div>
            <div className="flex gap-2">
              <span className="text-light-gray w-24">Best Time:</span>
              <span className="font-bold text-white">{result.bestEatingTime}</span>
            </div>
            <div className="mt-4 p-3 bg-darker/50 rounded border-l-2 border-neon text-gray-300 italic">
              " {result.coachTip} "
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
