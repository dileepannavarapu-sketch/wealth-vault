import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const GOAL_CATEGORIES = [
  { value: 'housing', label: 'Housing' },
  { value: 'car', label: 'Car' },
  { value: 'education', label: 'Education' },
  { value: 'emergency', label: 'Emergency Fund' },
  { value: 'retirement', label: 'Retirement' },
  { value: 'other', label: 'Other' }
];

const GOAL_PRIORITIES = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' }
];

const GoalModal = ({ isOpen, onClose, onSave, goal }) => {
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    targetAmount: '',
    currentAmount: '',
    targetDate: '',
    priority: 'medium',
    notes: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (goal) {
        // Editing existing goal
        setFormData({
          name: goal.name || '',
          category: goal.category || '',
          targetAmount: goal.targetAmount || '',
          currentAmount: goal.currentAmount || '',
          targetDate: goal.targetDate || '',
          priority: goal.priority || 'medium',
          notes: goal.notes || ''
        });
      } else {
        // Adding new goal
        setFormData({
          name: '',
          category: '',
          targetAmount: '',
          currentAmount: '',
          targetDate: '',
          priority: 'medium',
          notes: ''
        });
      }
      setErrors({});
    }
  }, [isOpen, goal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Goal name is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.targetAmount || parseFloat(formData.targetAmount) <= 0) {
      newErrors.targetAmount = 'Target amount must be greater than 0';
    }

    if (!formData.currentAmount || parseFloat(formData.currentAmount) < 0) {
      newErrors.currentAmount = 'Current amount cannot be negative';
    }

    if (parseFloat(formData.currentAmount) > parseFloat(formData.targetAmount)) {
      newErrors.currentAmount = 'Current amount cannot exceed target amount';
    }

    if (!formData.targetDate) {
      newErrors.targetDate = 'Target date is required';
    } else {
      const targetDate = new Date(formData.targetDate);
      const today = new Date();
      if (targetDate <= today) {
        newErrors.targetDate = 'Target date must be in the future';
      }
    }

    if (!formData.priority) {
      newErrors.priority = 'Priority is required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const goalData = {
      name: formData.name.trim(),
      category: formData.category,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount),
      targetDate: formData.targetDate,
      priority: formData.priority,
      notes: formData.notes.trim()
    };

    onSave(goalData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={goal ? 'Edit Goal' : 'Add Financial Goal'}
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Goal Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g., House Down Payment"
          required
        />

        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select Category</option>
            {GOAL_CATEGORIES.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="form-error">{errors.category}</p>
          )}
        </div>

        <div className="form-row">
          <Input
            label="Target Amount (₹)"
            name="targetAmount"
            type="number"
            value={formData.targetAmount}
            onChange={handleChange}
            error={errors.targetAmount}
            placeholder="2000000"
            min="0"
            step="0.01"
            required
          />

          <Input
            label="Current Amount (₹)"
            name="currentAmount"
            type="number"
            value={formData.currentAmount}
            onChange={handleChange}
            error={errors.currentAmount}
            placeholder="500000"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-row">
          <Input
            label="Target Date"
            name="targetDate"
            type="date"
            value={formData.targetDate}
            onChange={handleChange}
            error={errors.targetDate}
            min={new Date().toISOString().split('T')[0]}
            required
          />

          <div className="form-group">
            <label className="form-label">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="form-select"
              required
            >
              {GOAL_PRIORITIES.map(priority => (
                <option key={priority.value} value={priority.value}>
                  {priority.label}
                </option>
              ))}
            </select>
            {errors.priority && (
              <p className="form-error">{errors.priority}</p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Additional notes about this goal..."
            rows={3}
          />
        </div>

        <div className="form-actions">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
          >
            {goal ? 'Update Goal' : 'Add Goal'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default GoalModal;
