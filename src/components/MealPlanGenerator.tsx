import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Calendar, Zap, IndianRupee } from 'lucide-react';
import type { Meal } from '../types';
import { BodyVisualizer } from './BodyVisualizer';

export function MealPlanGenerator() {
  const [goal, setGoal] = useState('Muscle Gain');
  const [weight, setWeight] = useState(70);
  const [, setBodyFat] = useState(15);
  const [days, setDays] = useState('4');
  const [plan, setPlan] = useState<{ meals: Meal[], totalMacros: { calories: number; protein: number; carbs: number; fats: number }, stack: string[], hydration: string, estimatedCost: number } | null>(null);

  const generatePlan = (e: React.FormEvent) => {
    e.preventDefault();

    // Mock Generation Logic
    const w = weight;
    const isCut = goal === 'Fat Loss';
    const cals = isCut ? w * 22 : w * 33;

    // Indian budget foods cost estimates (mock in INR)
    const costEstimate = Math.round(w * 2.5); // very rough mock estimate

    setPlan({
      totalMacros: {
        calories: Math.round(cals),
        protein: Math.round(w * 2.2),
        carbs: Math.round(w * (isCut ? 2 : 4)),
        fats: Math.round(w * 0.8)
      },
      estimatedCost: costEstimate,
      hydration: `${Math.round(w * 0.04)} Liters`,
      stack: ['Creatine Monohydrate (5g)', 'Ashwagandha (500mg)', 'Omega-3 Fish Oil', 'Multivitamin'],
      meals: [
        {
          name: 'Meal 1: Budget Breakfast',
          time: '08:00 AM',
          foods: [{ id: '1', name: 'Oats with Peanut Butter & 3 Whole Eggs', calories: 450, protein: 30, carbs: 40, fats: 20 }],
          macros: { calories: 450, protein: 30, carbs: 40, fats: 20 }
        },
        {
          name: 'Meal 2: Pre-Workout Lunch',
          time: '01:00 PM',
          foods: [{ id: '2', name: 'Soya Chunks (50g) with Rice & Dal', calories: 480, protein: 35, carbs: 70, fats: 5 }],
          macros: { calories: 480, protein: 35, carbs: 70, fats: 5 }
        },
        {
          name: 'Meal 3: Post-Workout Quick',
          time: '04:30 PM',
          foods: [{ id: '3', name: 'Whey Protein (or 6 Egg Whites) + Banana', calories: 200, protein: 25, carbs: 25, fats: 0 }],
          macros: { calories: 200, protein: 25, carbs: 25, fats: 0 }
        },
        {
          name: 'Meal 4: Heavy Dinner',
          time: '08:00 PM',
          foods: [{ id: '4', name: 'Chicken Breast (or Paneer) with Roti', calories: 500, protein: 40, carbs: 50, fats: 15 }],
          macros: { calories: 500, protein: 40, carbs: 50, fats: 15 }
        },
        {
          name: 'Meal 5: Before Bed',
          time: '10:30 PM',
          foods: [{ id: '5', name: 'Moong Dal Chilla / Milk', calories: 250, protein: 15, carbs: 20, fats: 8 }],
          macros: { calories: 250, protein: 15, carbs: 20, fats: 8 }
        }
      ]
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 pb-20"
    >
      <h1 className="text-3xl font-bebas text-neon mb-4 tracking-wider">MEAL PLAN GENERATOR</h1>

      {!plan ? (
        <form onSubmit={generatePlan} className="bg-gray p-6 rounded-xl border border-darker space-y-6">

          <BodyVisualizer onStateChange={(w, bf) => { setWeight(w); setBodyFat(bf); }} />

          <div>
            <label className="flex items-center gap-2 text-light-gray uppercase text-sm font-bold mb-2">
              <Zap className="w-4 h-4 text-neon" /> Goal / Transformation
            </label>
            <select
              value={goal} onChange={(e) => setGoal(e.target.value)}
              className="w-full bg-darker text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-neon appearance-none"
            >
              <option>Muscle Gain</option>
              <option>Fat Loss</option>
              <option>Lean Bulk</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-light-gray uppercase text-sm font-bold mb-2">
              <Calendar className="w-4 h-4 text-neon" /> Workout Days / Week
            </label>
            <input
              type="number" min="1" max="7" value={days} onChange={(e) => setDays(e.target.value)} required
              className="w-full bg-darker text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-neon"
            />
          </div>

          <button type="submit" className="w-full bg-neon text-dark font-bebas text-xl py-3 rounded-lg tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2">
            <Dumbbell className="w-5 h-5" /> GENERATE PLAN
          </button>
        </form>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold font-bebas text-neon">YOUR CUSTOM PLAN</h2>
            <button onClick={() => setPlan(null)} className="text-light-gray hover:text-white text-sm underline">Reset</button>
          </div>

          {/* Daily Targets */}
          <div className="bg-gray p-4 rounded-xl border border-neon/30">
            <h3 className="uppercase text-sm text-light-gray font-bold mb-3">Daily Targets</h3>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <div className="text-xs text-light-gray">CAL</div>
                <div className="font-bold text-lg">{plan.totalMacros.calories}</div>
              </div>
              <div className="text-blue-400">
                <div className="text-xs text-blue-400/70">PRO</div>
                <div className="font-bold text-lg">{plan.totalMacros.protein}g</div>
              </div>
              <div className="text-green-400">
                <div className="text-xs text-green-400/70">CARB</div>
                <div className="font-bold text-lg">{plan.totalMacros.carbs}g</div>
              </div>
              <div className="text-yellow-400">
                <div className="text-xs text-yellow-400/70">FAT</div>
                <div className="font-bold text-lg">{plan.totalMacros.fats}g</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-darker flex justify-between text-sm">
              <span className="text-light-gray">Hydration Target:</span>
              <span className="font-bold text-blue-400">{plan.hydration}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm items-center">
              <span className="flex items-center gap-1 text-light-gray"><IndianRupee className="w-3 h-3"/> Est. Daily Cost:</span>
              <span className="font-bold text-neon">₹{plan.estimatedCost}</span>
            </div>
          </div>

          {/* Meals */}
          <div className="space-y-3">
            {plan.meals.map((meal, idx) => (
              <div key={idx} className="bg-darker p-4 rounded-lg border-l-4 border-neon">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-bold font-bebas tracking-wide text-lg">{meal.name}</div>
                  <div className="text-xs text-light-gray bg-gray px-2 py-1 rounded">{meal.time}</div>
                </div>
                <div className="text-sm text-gray-300 mb-2">{meal.foods[0].name}</div>
                <div className="flex gap-3 text-xs text-light-gray">
                  <span>{meal.macros.calories} kcal</span>
                  <span>P: {meal.macros.protein}g</span>
                  <span>C: {meal.macros.carbs}g</span>
                  <span>F: {meal.macros.fats}g</span>
                </div>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div className="bg-gray p-4 rounded-xl">
            <h3 className="uppercase text-sm text-light-gray font-bold mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-neon" /> Supplement Stack
            </h3>
            <ul className="space-y-2">
              {plan.stack.map((supp, idx) => (
                <li key={idx} className="text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-neon rounded-full"></div> {supp}
                </li>
              ))}
            </ul>
          </div>

        </motion.div>
      )}
    </motion.div>
  );
}
