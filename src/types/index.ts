export type DrinkType = 'beer' | 'spirit' | 'red-wine' | 'white-wine' | 'mixed-drink' | 'sake';

export interface Drink {
  id: string;
  type: DrinkType;
  quantity: number;
  calories: number;
  timestamp: string; // ISO date string
}

export interface DrinkTypeInfo {
  id: DrinkType;
  name: string;
  emoji: string;
  defaultCalories: number;
}

export interface CalorieDefaults {
  beer: number;
  spirit: number;
  'red-wine': number;
  'white-wine': number;
  'mixed-drink': number;
  sake: number;
}

export interface AppData {
  drinks: Drink[];
  calorieDefaults: CalorieDefaults;
}

export const DRINK_TYPES: DrinkTypeInfo[] = [
  { id: 'beer', name: 'Beer', emoji: '🍺', defaultCalories: 150 },
  { id: 'spirit', name: 'Spirit', emoji: '🥃', defaultCalories: 100 },
  { id: 'red-wine', name: 'Red Wine', emoji: '🍷', defaultCalories: 125 },
  { id: 'white-wine', name: 'White Wine', emoji: '🥂', defaultCalories: 120 },
  { id: 'mixed-drink', name: 'Mixed Drink', emoji: '🍹', defaultCalories: 200 },
  { id: 'sake', name: 'Sake', emoji: '🍶', defaultCalories: 135 },
];

export const DEFAULT_CALORIE_DEFAULTS: CalorieDefaults = {
  beer: 150,
  spirit: 100,
  'red-wine': 125,
  'white-wine': 120,
  'mixed-drink': 200,
  sake: 135,
};

