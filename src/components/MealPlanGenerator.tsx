import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Scale, Calendar, Zap } from 'lucide-react';
import type { Meal } from '../types';

export function MealPlanGenerator() {
  const [goal, setGoal] = useState('Muscle Gain');
  const [weight, setWeight] = useState('');
  const [days, setDays] = useState('4');
  const [plan, setPlan] = useState<{ meals: Meal[], totalMacros: { calories: number; protein: number; carbs: number; fats: number }, stack: string[], hydration: string } | null>(null);

  const generatePlan = (e: React.FormEvent) => {
    e.preventDefault();

    // Mock Generation Logic
    const w = parseInt(weight) || 70;
    const isCut = goal === 'Fat Loss';
    const cals = isCut ? w * 22 : w * 33;

    setPlan({
      totalMacros: {
        calories: Math.round(cals),
        protein: Math.round(w * 2.2),
        carbs: Math.round(w * (isCut ? 2 : 4)),
        fats: Math.round(w * 0.8)
      },
      hydration: `${Math.round(w * 0.04)} Liters`,
      stack: ['Creatine Monohydrate (5g)', 'Whey Isolate', 'Omega-3 Fish Oil', 'Multivitamin'],
      meals: [
        {
          name: 'Meal 1: Power Breakfast',
          time: '08:00 AM',
          foods: [{ id: '1', name: 'Oats with Whey & Berries', calories: 450, protein: 35, carbs: 55, fats: 10 }],
          macros: { calories: 450, protein: 35, carbs: 55, fats: 10 }
        },
        {
          name: 'Meal 2: Pre-Workout',
          time: '12:00 PM',
          foods: [{ id: '2', name: 'Chicken Breast & White Rice', calories: 500, protein: 45, carbs: 60, fats: 5 }],
          macros: { calories: 500, protein: 45, carbs: 60, fats: 5 }
        },
        {
          name: 'Meal 3: Post-Workout Shake',
          time: '02:30 PM',
          foods: [{ id: '3', name: 'Whey Protein + Banana', calories: 250, protein: 25, carbs: 30, fats: 2 }],
          macros: { calories: 250, protein: 25, carbs: 30, fats: 2 }
        },
        {
          name: 'Meal 4: Dinner',
          time: '07:00 PM',
          foods: [{ id: '4', name: 'Lean Beef & Sweet Potato', calories: 600, protein: 40, carbs: 50, fats: 20 }],
          macros: { calories: 600, protein: 40, carbs: 50, fats: 20 }
        },
        {
          name: 'Meal 5: Before Bed',
          time: '10:00 PM',
          foods: [{ id: '5', name: 'Greek Yogurt & Almonds', calories: 300, protein: 25, carbs: 10, fats: 15 }],
          macros: { calories: 300, protein: 25, carbs: 10, fats: 15 }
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
          <div>
            <label className="flex items-center gap-2 text-light-gray uppercase text-sm font-bold mb-2">
              <Zap className="w-4 h-4 text-neon" /> Primary Goal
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
              <Scale className="w-4 h-4 text-neon" /> Body Weight (kg)
            </label>
            <input
              type="number" value={weight} onChange={(e) => setWeight(e.target.value)} required placeholder="e.g. 75"
              className="w-full bg-darker text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-neon"
            />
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
