import { useState, useEffect } from 'react';

const GOALS_KEY = 'wealth-tracker-goals';

export const useGoals = () => {
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const loadGoals = () => {
      const savedGoals = localStorage.getItem(GOALS_KEY);
      if (savedGoals) {
        try {
          setGoals(JSON.parse(savedGoals));
        } catch (error) {
          console.error('Error loading goals:', error);
          setGoals([]);
        }
      }
    };

    // Load goals on mount
    loadGoals();

    // Listen for storage changes (when goals are updated from other tabs/components)
    const handleStorageChange = (e) => {
      if (e.key === GOALS_KEY) {
        loadGoals();
      }
    };

    // Listen for custom goals update events (within same tab)
    const handleGoalsUpdate = () => {
      loadGoals();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('goalsUpdated', handleGoalsUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('goalsUpdated', handleGoalsUpdate);
    };
  }, []);

  const addGoal = (goalData) => {
    const newGoal = {
      id: Date.now().toString(),
      ...goalData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    localStorage.setItem(GOALS_KEY, JSON.stringify(updatedGoals));

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('goalsUpdated'));

    return newGoal;
  };

  const updateGoal = (goalId, updates) => {
    const updatedGoals = goals.map((goal) =>
      goal.id === goalId
        ? { ...goal, ...updates, updatedAt: new Date().toISOString() }
        : goal
    );
    setGoals(updatedGoals);
    localStorage.setItem(GOALS_KEY, JSON.stringify(updatedGoals));

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('goalsUpdated'));
  };

  const deleteGoal = (goalId) => {
    const updatedGoals = goals.filter((goal) => goal.id !== goalId);
    setGoals(updatedGoals);
    localStorage.setItem(GOALS_KEY, JSON.stringify(updatedGoals));

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('goalsUpdated'));
  };

  const getGoalById = (goalId) => {
    return goals.find((goal) => goal.id === goalId);
  };

  return {
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    getGoalById,
  };
};
