import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveToStorage, getFromStorage } from '../utils/storageUtils';

const GamificationContext = createContext();

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within GamificationProvider');
  }
  return context;
};

export const GamificationProvider = ({ children }) => {
  const [xp, setXP] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [coins, setCoins] = useState(0);
  const [notifications, setNotifications] = useState([]);

  // XP requirements per level
  const getXPForLevel = (lvl) => Math.floor(100 * Math.pow(1.5, lvl - 1));

  // Calculate current level based on XP
  const calculateLevel = (currentXP) => {
    let lvl = 1;
    while (currentXP >= getXPForLevel(lvl + 1)) {
      lvl++;
    }
    return lvl;
  };

  // Load from localStorage
  useEffect(() => {
    const saved = getFromStorage('gamification');
    if (saved) {
      setXP(saved.xp || 0);
      setLevel(saved.level || 1);
      setStreak(saved.streak || 0);
      setAchievements(saved.achievements || []);
      setCoins(saved.coins || 0);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    saveToStorage('gamification', { xp, level, streak, achievements, coins });
  }, [xp, level, streak, achievements, coins]);

  // Add XP
  const addXP = (amount) => {
    setXP(prev => {
      const newXP = prev + amount;
      const newLevel = calculateLevel(newXP);
      
      if (newLevel > level) {
        showNotification('levelUp', `Level Up! You reached level ${newLevel}!`);
      }
      
      setLevel(newLevel);
      return newXP;
    });
  };

  // Add coins
  const addCoins = (amount) => {
    setCoins(prev => prev + amount);
  };

  // Increment streak
  const incrementStreak = () => {
    setStreak(prev => {
      const newStreak = prev + 1;
      if (newStreak % 7 === 0) {
        showNotification('streak', `${newStreak} day streak! Keep it up!`);
      }
      return newStreak;
    });
  };

  // Reset streak
  const resetStreak = () => {
    setStreak(0);
  };

  // Unlock achievement
  const unlockAchievement = (achievementId) => {
    if (!achievements.includes(achievementId)) {
      setAchievements(prev => [...prev, achievementId]);
      showNotification('achievement', 'Achievement Unlocked!');
      addXP(50);
      addCoins(10);
    }
  };

  // Show notification
  const showNotification = (type, message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // Get XP progress to next level
  const getLevelProgress = () => {
    const currentLevelXP = getXPForLevel(level);
    const nextLevelXP = getXPForLevel(level + 1);
    const progress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.min(progress, 100);
  };

  // Get XP needed for next level
  const getXPToNextLevel = () => {
    const currentLevelXP = getXPForLevel(level);
    const nextLevelXP = getXPForLevel(level + 1);
    return nextLevelXP - xp;
  };

  const value = {
    xp,
    level,
    streak,
    achievements,
    coins,
    notifications,
    addXP,
    addCoins,
    incrementStreak,
    resetStreak,
    unlockAchievement,
    showNotification,
    getLevelProgress,
    getXPToNextLevel
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};
