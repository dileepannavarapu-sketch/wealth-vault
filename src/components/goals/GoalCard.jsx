import React from 'react';
import { useGoals } from '../../hooks/useGoals';
import { useOpenModal } from '../../stores/modalStore';

const GoalCard = ({ goal, status, statusColor, statusText, icon }) => {
  const { updateGoal, deleteGoal } = useGoals();
  const openModal = useOpenModal();

  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const monthsRemaining = Math.max(0, Math.ceil((new Date(goal.targetDate) - new Date()) / (1000 * 60 * 60 * 24 * 30)));
  const monthlyRequired = monthsRemaining > 0 ? (goal.targetAmount - goal.currentAmount) / monthsRemaining : 0;

  const formatCurrency = (value) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const handleEdit = () => {
    openModal('goal', goal);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      deleteGoal(goal.id);
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-400',
      medium: 'text-yellow-400',
      low: 'text-green-400'
    };
    return colors[priority] || 'text-gray-400';
  };

  return (
    <div className="goal-card">
      <div className="goal-header">
        <div className="goal-title-section">
          <span className="goal-icon">{icon}</span>
          <div className="goal-title-content">
            <h3 className="goal-title">{goal.name}</h3>
            <div className="goal-meta">
              <span className={`goal-priority ${getPriorityColor(goal.priority)}`}>
                {goal.priority.toUpperCase()}
              </span>
              <span className="goal-category">{goal.category}</span>
            </div>
          </div>
        </div>
        <div className="goal-actions">
          <button 
            className="btn-icon"
            onClick={handleEdit}
            title="Edit Goal"
          >
            ✏️
          </button>
          <button 
            className="btn-icon btn-danger"
            onClick={handleDelete}
            title="Delete Goal"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="goal-progress">
        <div className="goal-amounts">
          <span className="goal-current">{formatCurrency(goal.currentAmount)}</span>
          <span className="goal-separator">/</span>
          <span className="goal-target">{formatCurrency(goal.targetAmount)}</span>
        </div>
        <div className="goal-progress-bar">
          <div 
            className="goal-progress-fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>
        <div className="goal-progress-text">
          {progress.toFixed(1)}% Complete
        </div>
      </div>

      <div className="goal-details">
        <div className="goal-detail-item">
          <span className="goal-detail-label">Target Date:</span>
          <span className="goal-detail-value">{formatDate(goal.targetDate)}</span>
        </div>
        <div className="goal-detail-item">
          <span className="goal-detail-label">Monthly Required:</span>
          <span className="goal-detail-value">{formatCurrency(monthlyRequired)}</span>
        </div>
        <div className="goal-detail-item">
          <span className="goal-detail-label">Status:</span>
          <span className={`goal-detail-value ${statusColor}`}>
            {statusText}
          </span>
        </div>
      </div>

      {goal.notes && (
        <div className="goal-notes">
          <p className="goal-notes-text">{goal.notes}</p>
        </div>
      )}
    </div>
  );
};

export default GoalCard;
