export interface Macro {
  protein: number;
  carbs: number;
  fats: number;
}

export interface FoodItem extends Macro {
  id: string;
  name: string;
  calories: number;
  fiber?: number;
  gymRating?: string;
  bestEatingTime?: string;
  coachTip?: string;
}

export interface Meal {
  name: string;
  foods: FoodItem[];
  macros: Macro & { calories: number };
  time?: string;
}
