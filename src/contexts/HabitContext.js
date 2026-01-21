
import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveToStorage, getFromStorage } from '../utils/storageUtils';
import { calculateStreak, getToday } from '../utils/dateUtils';

const HabitContext = createContext();

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within HabitProvider');
  }
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load habits from localStorage on mount
  useEffect(() => {
    const savedHabits = getFromStorage('habits');
    if (savedHabits && Array.isArray(savedHabits)) {
      setHabits(savedHabits);
    }
    setLoading(false);
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      saveToStorage('habits', habits);
    }
  }, [habits, loading]);

  // Add a new habit
  const addHabit = (habitData) => {
    const newHabit = {
      id: Date.now().toString(),
      name: habitData.name,
      description: habitData.description || '',
      category: habitData.category || 'General',
      color: habitData.color || '#8B5CF6',
      icon: habitData.icon || 'Target',
      frequency: habitData.frequency || 'daily',
      completions: [],
      currentStreak: 0,
      longestStreak: 0,
      createdAt: new Date().toISOString(),
      archived: false
    };
    
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  };

  // Update an existing habit
  const updateHabit = (id, updates) => {
    setHabits(prev => prev.map(habit => 
      habit.id === id ? { ...habit, ...updates } : habit
    ));
  };

  // Delete a habit
  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(habit => habit.id !== id));
  };

  // Toggle habit completion for a specific date
  const toggleCompletion = (habitId, date = getToday()) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== habitId) return habit;

      const completions = habit.completions || [];
      const isCompleted = completions.includes(date);
      
      let newCompletions;
      if (isCompleted) {
        newCompletions = completions.filter(d => d !== date);
      } else {
        newCompletions = [...completions, date].sort();
      }

      const currentStreak = calculateStreak(newCompletions);
      const longestStreak = Math.max(habit.longestStreak || 0, currentStreak);

      return {
        ...habit,
        completions: newCompletions,
        currentStreak,
        longestStreak
      };
    }));
  };

  // Archive/unarchive a habit
  const toggleArchive = (id) => {
    setHabits(prev => prev.map(habit =>
      habit.id === id ? { ...habit, archived: !habit.archived } : habit
    ));
  };

  // Get active habits (not archived)
  const getActiveHabits = () => {
    return habits.filter(h => !h.archived);
  };

  // Get habits by category
  const getHabitsByCategory = (category) => {
    return habits.filter(h => h.category === category && !h.archived);
  };

  // Get all categories
  const getCategories = () => {
    const categories = new Set(habits.map(h => h.category));
    return Array.from(categories);
  };

  const value = {
    habits,
    loading,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleCompletion,
    toggleArchive,
    getActiveHabits,
    getHabitsByCategory,
    getCategories
  };

  return (
    <HabitContext.Provider value={value}>
      {children}
    </HabitContext.Provider>
  );
};
