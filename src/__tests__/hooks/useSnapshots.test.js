import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSnapshots } from '../../hooks/useSnapshots';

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

describe('useSnapshots', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  it('initializes with empty snapshots', () => {
    const { result } = renderHook(() => useSnapshots());

    expect(result.current.snapshots).toEqual([]);
    expect(localStorageMock.getItem).toHaveBeenCalledWith(
      'wealth-tracker-snapshots'
    );
  });

  it('loads snapshots from localStorage', () => {
    const mockSnapshots = [
      {
        id: '1',
        date: '2024-01-01',
        totalAssets: 500000,
        totalLiabilities: 100000,
        netWorth: 400000,
      },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockSnapshots));

    const { result } = renderHook(() => useSnapshots());

    expect(result.current.snapshots).toEqual(mockSnapshots);
  });

  it('handles localStorage parse error gracefully', () => {
    localStorageMock.getItem.mockReturnValue('invalid json');

    const { result } = renderHook(() => useSnapshots());

    expect(result.current.snapshots).toEqual([]);
  });

  it('saves snapshot correctly', () => {
    const { result } = renderHook(() => useSnapshots());

    const mockAssets = [{ currentValue: 100000 }, { currentValue: 200000 }];

    const mockLiabilities = [{ outstanding: 50000 }];

    act(() => {
      result.current.saveSnapshot(mockAssets, mockLiabilities);
    });

    expect(localStorageMock.setItem).toHaveBeenCalled();
    expect(result.current.snapshots).toHaveLength(1);

    const savedSnapshot = result.current.snapshots[0];
    expect(savedSnapshot.totalAssets).toBe(300000);
    expect(savedSnapshot.totalLiabilities).toBe(50000);
    expect(savedSnapshot.netWorth).toBe(250000);
    expect(savedSnapshot).toHaveProperty('id');
    expect(savedSnapshot).toHaveProperty('date');
  });

  it('deletes snapshot correctly', () => {
    const mockSnapshots = [
      { id: '1', date: '2024-01-01' },
      { id: '2', date: '2024-02-01' },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockSnapshots));

    const { result } = renderHook(() => useSnapshots());

    act(() => {
      result.current.deleteSnapshot('1');
    });

    expect(result.current.snapshots).toHaveLength(1);
    expect(result.current.snapshots[0].id).toBe('2');
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('clears all snapshots', () => {
    const mockSnapshots = [
      { id: '1', date: '2024-01-01' },
      { id: '2', date: '2024-02-01' },
    ];

    localStorageMock.getItem.mockReturnValue(JSON.stringify(mockSnapshots));

    const { result } = renderHook(() => useSnapshots());

    act(() => {
      result.current.clearSnapshots();
    });

    expect(result.current.snapshots).toEqual([]);
    expect(localStorageMock.removeItem).toHaveBeenCalledWith(
      'wealth-tracker-snapshots'
    );
  });

  it('calculates category breakdown correctly', () => {
    const { result } = renderHook(() => useSnapshots());

    const mockAssets = [
      { category: 'Mutual Funds', currentValue: 100000 },
      { category: 'Stocks', currentValue: 200000 },
      { category: 'Mutual Funds', currentValue: 150000 },
    ];

    const mockLiabilities = [
      { type: 'Personal Loan', outstanding: 50000 },
      { type: 'Credit Card', outstanding: 25000 },
    ];

    act(() => {
      result.current.saveSnapshot(mockAssets, mockLiabilities);
    });

    const savedSnapshot = result.current.snapshots[0];
    expect(savedSnapshot.assetsByCategory['Mutual Funds']).toBe(250000);
    expect(savedSnapshot.assetsByCategory['Stocks']).toBe(200000);
    expect(savedSnapshot.liabilitiesByType['Personal Loan']).toBe(50000);
    expect(savedSnapshot.liabilitiesByType['Credit Card']).toBe(25000);
  });
});

