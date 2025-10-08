import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  useLocalStorage,
  useAssets,
  useLiabilities,
} from '../../hooks/useLocalStorage';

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

describe('useLocalStorage Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns initial value when localStorage is empty', () => {
    localStorageMock.getItem.mockReturnValue(null);

    const { result } = renderHook(() =>
      useLocalStorage('test-key', 'initial-value')
    );

    expect(result.current[0]).toBe('initial-value');
  });

  it('returns stored value from localStorage', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify('stored-value'));

    const { result } = renderHook(() =>
      useLocalStorage('test-key', 'initial-value')
    );

    expect(result.current[0]).toBe('stored-value');
  });

  it('updates localStorage when value changes', () => {
    localStorageMock.getItem.mockReturnValue(null);

    const { result } = renderHook(() =>
      useLocalStorage('test-key', 'initial-value')
    );

    act(() => {
      result.current[1]('new-value');
    });

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'test-key',
      JSON.stringify('new-value')
    );
    expect(result.current[0]).toBe('new-value');
  });

  it('handles function updates', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify(5));

    const { result } = renderHook(() => useLocalStorage('test-key', 0));

    act(() => {
      result.current[1]((prev) => prev + 1);
    });

    expect(result.current[0]).toBe(6);
  });

  it('handles localStorage errors gracefully', () => {
    localStorageMock.getItem.mockImplementation(() => {
      throw new Error('localStorage error');
    });

    const { result } = renderHook(() =>
      useLocalStorage('test-key', 'fallback')
    );

    expect(result.current[0]).toBe('fallback');
  });
});

describe('useAssets Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(JSON.stringify([]));
  });

  it('initializes with empty assets array', () => {
    const { result } = renderHook(() => useAssets());

    expect(result.current.assets).toEqual([]);
  });

  it('adds new asset', () => {
    const { result } = renderHook(() => useAssets());

    const newAsset = {
      name: 'Test Asset',
      category: 'Stocks',
      invested: 10000,
      currentValue: 12000,
    };

    act(() => {
      result.current.addAsset(newAsset);
    });

    expect(result.current.assets).toHaveLength(1);
    expect(result.current.assets[0]).toMatchObject(newAsset);
    expect(result.current.assets[0]).toHaveProperty('id');
    expect(result.current.assets[0]).toHaveProperty('createdAt');
    expect(result.current.assets[0]).toHaveProperty('updatedAt');
  });

  it('updates existing asset', () => {
    const { result } = renderHook(() => useAssets());

    // First add an asset
    act(() => {
      result.current.addAsset({
        name: 'Test Asset',
        category: 'Stocks',
        invested: 10000,
        currentValue: 12000,
      });
    });

    const assetId = result.current.assets[0].id;
    const updates = { currentValue: 15000 };

    act(() => {
      result.current.updateAsset(assetId, updates);
    });

    expect(result.current.assets[0].currentValue).toBe(15000);
    expect(result.current.assets[0]).toHaveProperty('updatedAt');
  });

  it('deletes asset', () => {
    const { result } = renderHook(() => useAssets());

    // First add an asset
    act(() => {
      result.current.addAsset({
        name: 'Test Asset',
        category: 'Stocks',
        invested: 10000,
        currentValue: 12000,
      });
    });

    expect(result.current.assets).toHaveLength(1);

    const assetId = result.current.assets[0].id;

    act(() => {
      result.current.deleteAsset(assetId);
    });

    expect(result.current.assets).toHaveLength(0);
  });

  it('gets asset by id', () => {
    const { result } = renderHook(() => useAssets());

    // First add an asset
    act(() => {
      result.current.addAsset({
        name: 'Test Asset',
        category: 'Stocks',
        invested: 10000,
        currentValue: 12000,
      });
    });

    const assetId = result.current.assets[0].id;
    const retrievedAsset = result.current.getAsset(assetId);
    expect(retrievedAsset).toMatchObject({
      name: 'Test Asset',
      category: 'Stocks',
      invested: 10000,
      currentValue: 12000,
    });
  });
});

describe('useLiabilities Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(JSON.stringify([]));
  });

  it('initializes with empty liabilities array', () => {
    const { result } = renderHook(() => useLiabilities());

    expect(result.current.liabilities).toEqual([]);
  });

  it('adds new liability', () => {
    const { result } = renderHook(() => useLiabilities());

    const newLiability = {
      name: 'Test Loan',
      type: 'Personal Loan',
      principal: 100000,
      outstanding: 50000,
    };

    act(() => {
      result.current.addLiability(newLiability);
    });

    expect(result.current.liabilities).toHaveLength(1);
    expect(result.current.liabilities[0]).toMatchObject(newLiability);
    expect(result.current.liabilities[0]).toHaveProperty('id');
    expect(result.current.liabilities[0]).toHaveProperty('createdAt');
    expect(result.current.liabilities[0]).toHaveProperty('updatedAt');
  });

  it('updates existing liability', () => {
    const { result } = renderHook(() => useLiabilities());

    // First add a liability
    act(() => {
      result.current.addLiability({
        name: 'Test Loan',
        type: 'Personal Loan',
        principal: 100000,
        outstanding: 50000,
      });
    });

    const liabilityId = result.current.liabilities[0].id;
    const updates = { outstanding: 30000 };

    act(() => {
      result.current.updateLiability(liabilityId, updates);
    });

    expect(result.current.liabilities[0].outstanding).toBe(30000);
    expect(result.current.liabilities[0]).toHaveProperty('updatedAt');
  });

  it('deletes liability', () => {
    const { result } = renderHook(() => useLiabilities());

    // First add a liability
    act(() => {
      result.current.addLiability({
        name: 'Test Loan',
        type: 'Personal Loan',
        principal: 100000,
        outstanding: 50000,
      });
    });

    expect(result.current.liabilities).toHaveLength(1);

    const liabilityId = result.current.liabilities[0].id;

    act(() => {
      result.current.deleteLiability(liabilityId);
    });

    expect(result.current.liabilities).toHaveLength(0);
  });
});
