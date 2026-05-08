
import { motion } from 'framer-motion';
import type { FoodItem } from '../types';
import { Trash2 } from 'lucide-react';

interface MyLogProps {
  loggedFoods: FoodItem[];
  onRemoveFood: (id: string) => void;
}

export function MyLog({ loggedFoods, onRemoveFood }: MyLogProps) {
  const totals = loggedFoods.reduce(
    (acc, food) => {
      acc.calories += food.calories;
      acc.protein += food.protein;
      acc.carbs += food.carbs;
      acc.fats += food.fats;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  // Mock targets
  const targets = { calories: 2500, protein: 180, carbs: 250, fats: 70 };

  const getPercent = (val: number, target: number) => Math.min(100, Math.round((val / target) * 100));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 pb-24"
    >
      <h1 className="text-3xl font-bebas text-neon mb-6 tracking-wider">MY LOG</h1>

      {/* Daily Summary */}
      <div className="bg-gray p-5 rounded-xl border border-darker shadow-lg mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon to-blue-500"></div>

        <div className="text-center mb-6">
          <div className="text-4xl font-bebas tracking-wide">{totals.calories}</div>
          <div className="text-sm text-light-gray uppercase tracking-wider">/ {targets.calories} kcal</div>
        </div>

        <div className="space-y-4">
          {/* Protein Bar */}
          <div>
            <div className="flex justify-between text-xs font-bold uppercase mb-1">
              <span className="text-blue-400">Protein</span>
              <span>{totals.protein}g / {targets.protein}g</span>
            </div>
            <div className="h-2 bg-darker rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${getPercent(totals.protein, targets.protein)}%` }}
                className="h-full bg-blue-500 rounded-full"
              />
            </div>
          </div>

          {/* Carbs Bar */}
          <div>
            <div className="flex justify-between text-xs font-bold uppercase mb-1">
              <span className="text-green-400">Carbs</span>
              <span>{totals.carbs}g / {targets.carbs}g</span>
            </div>
            <div className="h-2 bg-darker rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${getPercent(totals.carbs, targets.carbs)}%` }}
                className="h-full bg-green-500 rounded-full"
              />
            </div>
          </div>

          {/* Fats Bar */}
          <div>
            <div className="flex justify-between text-xs font-bold uppercase mb-1">
              <span className="text-yellow-400">Fats</span>
              <span>{totals.fats}g / {targets.fats}g</span>
            </div>
            <div className="h-2 bg-darker rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${getPercent(totals.fats, targets.fats)}%` }}
                className="h-full bg-yellow-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Food List */}
      <div>
        <h2 className="text-xl font-bebas text-white mb-4 tracking-wide">TODAY'S FOODS</h2>
        {loggedFoods.length === 0 ? (
          <div className="text-center text-light-gray py-8 bg-darker rounded-lg border border-gray border-dashed">
            No foods logged yet. Go search!
          </div>
        ) : (
          <div className="space-y-3">
            {loggedFoods.map((food, idx) => (
              <motion.div
                key={`${food.id}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-darker p-4 rounded-lg flex justify-between items-center group"
              >
                <div>
                  <div className="font-bold text-sm mb-1">{food.name}</div>
                  <div className="flex gap-3 text-xs text-light-gray">
                    <span className="text-white">{food.calories} kcal</span>
                    <span className="text-blue-400">P:{food.protein}</span>
                    <span className="text-green-400">C:{food.carbs}</span>
                    <span className="text-yellow-400">F:{food.fats}</span>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveFood(`${food.id}-${idx}`)}
                  className="text-light-gray hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
