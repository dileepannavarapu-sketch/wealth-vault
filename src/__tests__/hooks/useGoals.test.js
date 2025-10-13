import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGoals } from '../../hooks/useGoals';

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock custom events
const mockDispatchEvent = vi.fn();
Object.defineProperty(window, 'dispatchEvent', {
  value: mockDispatchEvent,
});

describe('useGoals', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
    mockDispatchEvent.mockClear();
  });

  it('initializes with empty goals', () => {
    const { result } = renderHook(() => useGoals());

    expect(result.current.goals).toEqual([]);
    expect(localStorageMock.getItem).toHaveBeenCalledWith(
      'wealth-tracker-goals'
    );
  });

  it('loads goals from localStorage', () => {
    const mockGoals = [
      {
        id: '1',
        name: 'House Down Payment',
        category: 'housing',
        targetAmount: 2000000,
        currentAmount: 500000,
        targetDate: '2025-12-31',
        priority: 'high',
      },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockGoals));

    const { result } = renderHook(() => useGoals());

    expect(result.current.goals).toEqual(mockGoals);
  });

  it('handles localStorage parse error gracefully', () => {
    localStorageMock.getItem.mockReturnValue('invalid json');

    const { result } = renderHook(() => useGoals());

    expect(result.current.goals).toEqual([]);
  });

  it('adds new goal correctly', () => {
    const { result } = renderHook(() => useGoals());

    const goalData = {
      name: 'New Car',
      category: 'car',
      targetAmount: 1000000,
      currentAmount: 200000,
      targetDate: '2024-12-31',
      priority: 'medium',
      notes: 'For daily commute',
    };

    let addedGoal;
    act(() => {
      addedGoal = result.current.addGoal(goalData);
    });

    expect(addedGoal).toHaveProperty('id');
    expect(addedGoal).toHaveProperty('createdAt');
    expect(addedGoal).toHaveProperty('updatedAt');
    expect(addedGoal.name).toBe('New Car');

    expect(result.current.goals).toHaveLength(1);
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('updates existing goal correctly', () => {
    const mockGoals = [
      {
        id: '1',
        name: 'House Down Payment',
        category: 'housing',
        targetAmount: 2000000,
        currentAmount: 500000,
        targetDate: '2025-12-31',
        priority: 'high',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockGoals));

    const { result } = renderHook(() => useGoals());

    const updates = {
      currentAmount: 750000,
      priority: 'medium',
    };

    act(() => {
      result.current.updateGoal('1', updates);
    });

    const updatedGoal = result.current.goals[0];
    expect(updatedGoal.currentAmount).toBe(750000);
    expect(updatedGoal.priority).toBe('medium');
    expect(updatedGoal.updatedAt).not.toBe('2024-01-01');
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('deletes goal correctly', () => {
    const mockGoals = [
      { id: '1', name: 'Goal 1' },
      { id: '2', name: 'Goal 2' },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockGoals));

    const { result } = renderHook(() => useGoals());

    act(() => {
      result.current.deleteGoal('1');
    });

    expect(result.current.goals).toHaveLength(1);
    expect(result.current.goals[0].id).toBe('2');
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('gets goal by id correctly', () => {
    const mockGoals = [
      { id: '1', name: 'Goal 1' },
      { id: '2', name: 'Goal 2' },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockGoals));

    const { result } = renderHook(() => useGoals());

    const goal = result.current.getGoalById('2');
    expect(goal).toEqual({ id: '2', name: 'Goal 2' });
  });

  it('returns undefined for non-existent goal id', () => {
    const { result } = renderHook(() => useGoals());

    const goal = result.current.getGoalById('non-existent');
    expect(goal).toBeUndefined();
  });

  it('preserves existing goals when adding new one', () => {
    const mockGoals = [{ id: '1', name: 'Goal 1' }];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockGoals));

    const { result } = renderHook(() => useGoals());

    const newGoalData = {
      name: 'Goal 2',
      category: 'housing',
      targetAmount: 1000000,
      currentAmount: 0,
      targetDate: '2025-12-31',
      priority: 'high',
    };

    act(() => {
      result.current.addGoal(newGoalData);
    });

    expect(result.current.goals).toHaveLength(2);
    expect(result.current.goals[0].name).toBe('Goal 1');
    expect(result.current.goals[1].name).toBe('Goal 2');
  });
});
