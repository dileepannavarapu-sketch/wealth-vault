import React from 'react';
import GoalCard from './GoalCard';
import GoalModal from './GoalModal';
import Button from '../common/Button';
import { useGoals } from '../../hooks/useGoals';
import { useOpenModal } from '../../stores/modalStore';

const GoalsView = () => {
  const { goals } = useGoals();
  const openModal = useOpenModal();

  const handleAddGoal = () => {
    openModal('goal');
  };

  const getGoalIcon = (category) => {
    const icons = {
      housing: '🏠',
      car: '🚗',
      education: '🎓',
      emergency: '🚨',
      retirement: '👴',
      other: '🎯'
    };
    return icons[category] || '🎯';
  };

  const getGoalStatus = (goal) => {
    const now = new Date();
    const targetDate = new Date(goal.targetDate);
    const monthsRemaining = Math.max(0, (targetDate.getFullYear() - now.getFullYear()) * 12 + (targetDate.getMonth() - now.getMonth()));
    const progress = (goal.currentAmount / goal.targetAmount) * 100;
    
    if (progress >= 100) return 'completed';
    if (monthsRemaining <= 0) return 'overdue';
    if (progress < 25 && monthsRemaining < 6) return 'at-risk';
    if (progress < 50 && monthsRemaining < 12) return 'behind';
    return 'on-track';
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: 'text-green-400',
      'on-track': 'text-green-400',
      behind: 'text-yellow-400',
      'at-risk': 'text-orange-400',
      overdue: 'text-red-400'
    };
    return colors[status] || 'text-gray-400';
  };

  const getStatusText = (status) => {
    const texts = {
      completed: '✅ Completed',
      'on-track': '✅ On Track',
      behind: '⚠️ Behind',
      'at-risk': '🚨 At Risk',
      overdue: '❌ Overdue'
    };
    return texts[status] || '📊 Tracking';
  };

  return (
    <div className="goals-container">
      <div className="goals-header">
        <h1 className="goals-title">Financial Goals</h1>
        <p className="goals-subtitle">Track your progress towards financial milestones</p>
        <Button 
          variant="primary"
          onClick={handleAddGoal}
        >
          + Add New Goal
        </Button>
      </div>

      {goals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <h3 className="empty-title">No Goals Yet</h3>
          <p className="empty-description">
            Start by adding your first financial goal to track your progress.
          </p>
          <Button 
            variant="primary"
            onClick={handleAddGoal}
          >
            Add Your First Goal
          </Button>
        </div>
      ) : (
        <div className="goals-grid">
          {goals.map(goal => {
            const status = getGoalStatus(goal);
            return (
              <GoalCard
                key={goal.id}
                goal={goal}
                status={status}
                statusColor={getStatusColor(status)}
                statusText={getStatusText(status)}
                icon={getGoalIcon(goal.category)}
              />
            );
          })}
        </div>
      )}

      <GoalModal />
    </div>
  );
};

export default GoalsView;
