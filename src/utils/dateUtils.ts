import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  format,
  subDays,
  eachDayOfInterval,
  isSameDay,
  getDaysInMonth,
  getDay,
} from 'date-fns';
import { Drink } from '../types';

export type TimeFilter = 'today' | 'week' | 'month';

export const filterDrinksByPeriod = (drinks: Drink[], filter: TimeFilter): Drink[] => {
  const now = new Date();
  let start: Date;
  let end: Date;

  switch (filter) {
    case 'today':
      start = startOfDay(now);
      end = endOfDay(now);
      break;
    case 'week':
      start = startOfWeek(now, { weekStartsOn: 1 });
      end = endOfWeek(now, { weekStartsOn: 1 });
      break;
    case 'month':
      start = startOfMonth(now);
      end = endOfMonth(now);
      break;
  }

  return drinks.filter((drink) =>
    isWithinInterval(new Date(drink.timestamp), { start, end })
  );
};

export const getDrinksForDate = (drinks: Drink[], date: Date): Drink[] => {
  return drinks.filter((drink) => isSameDay(new Date(drink.timestamp), date));
};

export const getDrinksForMonth = (drinks: Drink[], year: number, month: number): Map<number, Drink[]> => {
  const daysInMonth = getDaysInMonth(new Date(year, month));
  const drinksByDay = new Map<number, Drink[]>();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayDrinks = getDrinksForDate(drinks, date);
    drinksByDay.set(day, dayDrinks);
  }

  return drinksByDay;
};

export const getSoberDaysInMonth = (drinks: Drink[], year: number, month: number): number => {
  const now = new Date();
  const daysInMonth = getDaysInMonth(new Date(year, month));
  let soberDays = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    // Only count past days and today
    if (date <= now) {
      const dayDrinks = getDrinksForDate(drinks, date);
      if (dayDrinks.length === 0 || dayDrinks.reduce((sum, d) => sum + d.quantity, 0) === 0) {
        soberDays++;
      }
    }
  }

  return soberDays;
};

export const getLast14DaysData = (drinks: Drink[]): { date: Date; count: number }[] => {
  const now = new Date();
  const start = subDays(startOfDay(now), 13);
  const days = eachDayOfInterval({ start, end: now });

  return days.map((date) => {
    const dayDrinks = getDrinksForDate(drinks, date);
    const count = dayDrinks.reduce((sum, d) => sum + d.quantity, 0);
    return { date, count };
  });
};

export const getLast30DaysStats = (drinks: Drink[]): { totalDrinks: number; avgPerDay: number; totalCalories: number } => {
  const now = new Date();
  const start = subDays(startOfDay(now), 29);
  
  const recentDrinks = drinks.filter((drink) =>
    isWithinInterval(new Date(drink.timestamp), { start, end: now })
  );

  const totalDrinks = recentDrinks.reduce((sum, d) => sum + d.quantity, 0);
  const totalCalories = recentDrinks.reduce((sum, d) => sum + d.calories, 0);
  const avgPerDay = totalDrinks / 30;

  return { totalDrinks, avgPerDay, totalCalories };
};

export const getDrinksByDayOfWeek = (drinks: Drink[]): number[] => {
  const now = new Date();
  const start = subDays(startOfDay(now), 29);
  
  const recentDrinks = drinks.filter((drink) =>
    isWithinInterval(new Date(drink.timestamp), { start, end: now })
  );

  // [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  const byDay = [0, 0, 0, 0, 0, 0, 0];
  
  recentDrinks.forEach((drink) => {
    const dayIndex = getDay(new Date(drink.timestamp));
    // Convert Sunday (0) to index 6, Mon (1) to index 0, etc.
    const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
    byDay[adjustedIndex] += drink.quantity;
  });

  return byDay;
};

export const getDrinksByType = (drinks: Drink[]): Record<string, number> => {
  const now = new Date();
  const start = subDays(startOfDay(now), 29);
  
  const recentDrinks = drinks.filter((drink) =>
    isWithinInterval(new Date(drink.timestamp), { start, end: now })
  );

  const byType: Record<string, number> = {};
  
  recentDrinks.forEach((drink) => {
    byType[drink.type] = (byType[drink.type] || 0) + drink.quantity;
  });

  return byType;
};

export const formatDate = (date: Date, formatStr: string = 'MMM d'): string => {
  return format(date, formatStr);
};

export const getFirstDayOfMonth = (year: number, month: number): number => {
  // Returns 0 for Sunday, 1 for Monday, etc.
  const day = getDay(new Date(year, month, 1));
  // Convert to Monday = 0, Sunday = 6
  return day === 0 ? 6 : day - 1;
};

