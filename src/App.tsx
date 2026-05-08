import { useState } from 'react';
import { Search, ClipboardList, BookOpen, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FoodSearch } from './components/FoodSearch';
import { MealPlanGenerator } from './components/MealPlanGenerator';
import { MyLog } from './components/MyLog';
import { AiCoach } from './components/AiCoach';
import type { FoodItem } from './types';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'plan' | 'log' | 'coach'>('search');
  const [loggedFoods, setLoggedFoods] = useState<FoodItem[]>([]);

  const handleAddFood = (food: FoodItem) => {
    setLoggedFoods((prev) => [...prev, food]);
    setActiveTab('log'); // Jump to log when added
  };

  const handleRemoveFood = (idStr: string) => {
    // idStr is expected to be `${food.id}-${idx}` to handle duplicates
    setLoggedFoods((prev) => prev.filter((_, idx) => `${prev[idx].id}-${idx}` !== idStr));
  };

  return (
    <div className="min-h-screen bg-darker text-white pb-20 max-w-md mx-auto relative overflow-hidden font-space">
      <AnimatePresence mode="wait">
        {activeTab === 'search' && (
          <motion.div key="search" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
            <FoodSearch onAddFood={handleAddFood} />
          </motion.div>
        )}
        {activeTab === 'plan' && (
          <motion.div key="plan" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
            <MealPlanGenerator />
          </motion.div>
        )}
        {activeTab === 'log' && (
          <motion.div key="log" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
            <MyLog loggedFoods={loggedFoods} onRemoveFood={handleRemoveFood} />
          </motion.div>
        )}
        {activeTab === 'coach' && (
          <motion.div key="coach" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="h-full">
            <AiCoach />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-darker border-t border-gray px-4 py-3 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button
            onClick={() => setActiveTab('search')}
            className={`flex flex-col items-center gap-1 w-1/4 ${activeTab === 'search' ? 'text-neon' : 'text-light-gray hover:text-white'} transition-colors`}
          >
            <Search className="w-6 h-6" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Search</span>
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className={`flex flex-col items-center gap-1 w-1/4 ${activeTab === 'plan' ? 'text-neon' : 'text-light-gray hover:text-white'} transition-colors`}
          >
            <ClipboardList className="w-6 h-6" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Plan</span>
          </button>
          <button
            onClick={() => setActiveTab('log')}
            className={`flex flex-col items-center gap-1 w-1/4 relative ${activeTab === 'log' ? 'text-neon' : 'text-light-gray hover:text-white'} transition-colors`}
          >
            <div className="relative">
              <BookOpen className="w-6 h-6" />
              {loggedFoods.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-neon text-dark text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {loggedFoods.length}
                </span>
              )}
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider">Log</span>
          </button>
          <button
            onClick={() => setActiveTab('coach')}
            className={`flex flex-col items-center gap-1 w-1/4 ${activeTab === 'coach' ? 'text-neon' : 'text-light-gray hover:text-white'} transition-colors`}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Coach</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
