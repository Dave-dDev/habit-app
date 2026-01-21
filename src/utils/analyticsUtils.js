// Analytics utility functions

import { getDateRange, formatDate } from './dateUtils';

/**
 * Calculate completion rate for a habit
 */
export const calculateCompletionRate = (completions, totalDays) => {
  if (!completions || totalDays === 0) return 0;
  return Math.round((completions.length / totalDays) * 100);
};

/**
 * Get completion statistics for a habit
 */
export const getHabitStats = (habit, days = 30) => {
  const dateRange = getDateRange(days);
  const completions = habit.completions || [];
  const completedInRange = completions.filter(date => dateRange.includes(date));
  
  return {
    totalCompletions: completedInRange.length,
    completionRate: calculateCompletionRate(completedInRange, days),
    currentStreak: habit.currentStreak || 0,
    longestStreak: habit.longestStreak || 0,
    totalDays: days
  };
};

/**
 * Calculate overall statistics for all habits
 */
export const calculateOverallStats = (habits) => {
  const today = formatDate(new Date());
  const totalHabits = habits.length;
  const activeHabits = habits.filter(h => !h.archived).length;
  
  const completedToday = habits.filter(h => 
    h.completions && h.completions.includes(today)
  ).length;
  
  const todayCompletionRate = activeHabits > 0 
    ? Math.round((completedToday / activeHabits) * 100) 
    : 0;
  
  const totalStreaks = habits.reduce((sum, h) => sum + (h.currentStreak || 0), 0);
  const longestStreak = Math.max(...habits.map(h => h.longestStreak || 0), 0);
  
  return {
    totalHabits,
    activeHabits,
    completedToday,
    todayCompletionRate,
    averageStreak: activeHabits > 0 ? Math.round(totalStreaks / activeHabits) : 0,
    longestStreak
  };
};

/**
 * Get completion data for chart visualization
 */
export const getChartData = (habits, days = 30) => {
  const dateRange = getDateRange(days);
  const data = dateRange.map(date => {
    const completed = habits.filter(h => 
      h.completions && h.completions.includes(date)
    ).length;
    
    return {
      date,
      completed,
      total: habits.length
    };
  });
  
  return data;
};

/**
 * Get category distribution
 */
export const getCategoryDistribution = (habits) => {
  const distribution = {};
  
  habits.forEach(habit => {
    const category = habit.category || 'Uncategorized';
    distribution[category] = (distribution[category] || 0) + 1;
  });
  
  return Object.entries(distribution).map(([name, count]) => ({
    name,
    count
  }));
};

/**
 * Find best performing habits
 */
export const getBestPerformingHabits = (habits, days = 30) => {
  return habits
    .map(habit => ({
      ...habit,
      stats: getHabitStats(habit, days)
    }))
    .sort((a, b) => b.stats.completionRate - a.stats.completionRate)
    .slice(0, 5);
};

/**
 * Detect patterns in habit completion
 */
export const detectPatterns = (habit) => {
  if (!habit.completions || habit.completions.length < 7) {
    return { bestDay: null, worstDay: null, insights: [] };
  }
  
  const dayStats = {
    0: { name: 'Sunday', count: 0 },
    1: { name: 'Monday', count: 0 },
    2: { name: 'Tuesday', count: 0 },
    3: { name: 'Wednesday', count: 0 },
    4: { name: 'Thursday', count: 0 },
    5: { name: 'Friday', count: 0 },
    6: { name: 'Saturday', count: 0 }
  };
  
  habit.completions.forEach(dateString => {
    const day = new Date(dateString).getDay();
    dayStats[day].count++;
  });
  
  const sortedDays = Object.values(dayStats).sort((a, b) => b.count - a.count);
  const insights = [];
  
  if (sortedDays[0].count > sortedDays[6].count * 2) {
    insights.push(`You're most consistent on ${sortedDays[0].name}s`);
  }
  
  if (sortedDays[6].count === 0) {
    insights.push(`Consider focusing on ${sortedDays[6].name}s`);
  }
  
  return {
    bestDay: sortedDays[0].name,
    worstDay: sortedDays[6].name,
    insights,
    dayStats: Object.values(dayStats)
  };
};

/**
 * Calculate consistency score (0-100)
 */
export const calculateConsistencyScore = (habit, days = 30) => {
  const stats = getHabitStats(habit, days);
  const streakBonus = Math.min((habit.currentStreak || 0) * 2, 20);
  return Math.min(stats.completionRate + streakBonus, 100);
};
