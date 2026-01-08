import 'react-native-get-random-values';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { Drink, DrinkType, CalorieDefaults, DEFAULT_CALORIE_DEFAULTS, AppData } from '../types';

const STORAGE_KEY = '@siptrack_data';

interface DrinkContextType {
  drinks: Drink[];
  calorieDefaults: CalorieDefaults;
  addDrink: (type: DrinkType, quantity: number) => void;
  removeDrink: (id: string) => void;
  updateCalorieDefaults: (defaults: CalorieDefaults) => void;
  clearAllData: () => void;
  exportData: () => AppData;
  importData: (data: AppData) => void;
  isLoading: boolean;
}

const DrinkContext = createContext<DrinkContextType | undefined>(undefined);

export const useDrinks = () => {
  const context = useContext(DrinkContext);
  if (!context) {
    throw new Error('useDrinks must be used within a DrinkProvider');
  }
  return context;
};

interface DrinkProviderProps {
  children: ReactNode;
}

export const DrinkProvider: React.FC<DrinkProviderProps> = ({ children }) => {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [calorieDefaults, setCalorieDefaults] = useState<CalorieDefaults>(DEFAULT_CALORIE_DEFAULTS);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from storage on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    if (!isLoading) {
      saveData();
    }
  }, [drinks, calorieDefaults, isLoading]);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue) {
        const data: AppData = JSON.parse(jsonValue);
        setDrinks(data.drinks || []);
        setCalorieDefaults(data.calorieDefaults || DEFAULT_CALORIE_DEFAULTS);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = async () => {
    try {
      const data: AppData = { drinks, calorieDefaults };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addDrink = (type: DrinkType, quantity: number) => {
    const newDrink: Drink = {
      id: uuidv4(),
      type,
      quantity,
      calories: calorieDefaults[type] * quantity,
      timestamp: new Date().toISOString(),
    };
    setDrinks((prev) => [...prev, newDrink]);
  };

  const removeDrink = (id: string) => {
    setDrinks((prev) => prev.filter((drink) => drink.id !== id));
  };

  const updateCalorieDefaults = (defaults: CalorieDefaults) => {
    setCalorieDefaults(defaults);
  };

  const clearAllData = async () => {
    setDrinks([]);
    setCalorieDefaults(DEFAULT_CALORIE_DEFAULTS);
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  };

  const exportData = (): AppData => {
    return { drinks, calorieDefaults };
  };

  const importData = (data: AppData) => {
    if (data.drinks) {
      setDrinks(data.drinks);
    }
    if (data.calorieDefaults) {
      setCalorieDefaults(data.calorieDefaults);
    }
  };

  return (
    <DrinkContext.Provider
      value={{
        drinks,
        calorieDefaults,
        addDrink,
        removeDrink,
        updateCalorieDefaults,
        clearAllData,
        exportData,
        importData,
        isLoading,
      }}
    >
      {children}
    </DrinkContext.Provider>
  );
};

