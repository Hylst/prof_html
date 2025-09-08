"use client";

import { useState, useEffect, useCallback } from "react";

type UserProgress = {
  level: number;
  xp: number;
  nextLevelXp: number;
  dailyStreak: number;
  completedLessons: string[];
  lastCompletedDate: string | null;
};

const INITIAL_PROGRESS: UserProgress = {
  level: 1,
  xp: 0,
  nextLevelXp: 1000,
  dailyStreak: 0,
  completedLessons: [],
  lastCompletedDate: null,
};

// Helper to check if two dates are consecutive days
const areConsecutiveDays = (date1: Date, date2: Date) => {
    const oneDay = 24 * 60 * 60 * 1000;
    const diffDays = Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
    return diffDays === 1;
}

// Helper to check if it's a new day
const isNewDay = (date1: Date, date2: Date) => {
    return date1.toDateString() !== date2.toDateString();
}


export const useUserProgress = () => {
  const [userProgress, setUserProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem("userProgress");
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error("Failed to load user progress from localStorage", error);
    } finally {
        setIsLoaded(true);
    }
  }, []);

  const saveProgress = useCallback((progress: UserProgress) => {
    try {
      localStorage.setItem("userProgress", JSON.stringify(progress));
      setUserProgress(progress);
    } catch (error) {
      console.error("Failed to save user progress to localStorage", error);
    }
  }, []);

  const completeLesson = useCallback((lessonId: string, xpGained: number) => {
    if (userProgress.completedLessons.includes(lessonId)) {
        return; // Already completed
    }

    const newXp = userProgress.xp + xpGained;
    let newLevel = userProgress.level;
    let newNextLevelXp = userProgress.nextLevelXp;

    // Level up logic
    if (newXp >= newNextLevelXp) {
        newLevel += 1;
        newNextLevelXp = Math.floor(newNextLevelXp * 1.5); // Increase XP needed for next level
    }
    
    // Daily streak logic
    const today = new Date();
    const lastDate = userProgress.lastCompletedDate ? new Date(userProgress.lastCompletedDate) : null;
    let newDailyStreak = userProgress.dailyStreak;

    if (lastDate) {
        if(isNewDay(today, lastDate)) {
             if (areConsecutiveDays(today, lastDate)) {
                newDailyStreak += 1;
            } else {
                newDailyStreak = 1; // Reset if not consecutive
            }
        }
    } else {
        newDailyStreak = 1; // First ever completion
    }

    const newProgress: UserProgress = {
      ...userProgress,
      xp: newXp,
      level: newLevel,
      nextLevelXp: newNextLevelXp,
      completedLessons: [...userProgress.completedLessons, lessonId],
      dailyStreak: newDailyStreak,
      lastCompletedDate: today.toISOString(),
    };
    saveProgress(newProgress);
  }, [userProgress, saveProgress]);
  
  const resetProgress = useCallback(() => {
    saveProgress(INITIAL_PROGRESS);
  }, [saveProgress]);

  return { userProgress, isLoaded, completeLesson, resetProgress };
};
