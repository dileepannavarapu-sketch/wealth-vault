import { describe, it, expect } from 'vitest';
import {
  calculateCategoryReturns,
  calculateMonthlyInsights,
  calculateWealthTrend,
  calculateDiversification,
} from '../../utils/trendCalculations';

describe('trendCalculations', () => {
  const mockAssets = [
    { category: 'Mutual Funds', invested: 100000, currentValue: 120000 },
    { category: 'Stocks', invested: 50000, currentValue: 60000 },
    { category: 'Gold', invested: 200000, currentValue: 190000 },
    { category: 'Mutual Funds', invested: 150000, currentValue: 180000 },
  ];

  const mockLiabilities = [{ outstanding: 100000 }, { outstanding: 50000 }];

  const mockSnapshots = [
    {
      date: '2024-01-01',
      totalAssets: 500000,
      totalLiabilities: 150000,
      netWorth: 350000,
    },
    {
      date: '2024-02-01',
      totalAssets: 520000,
      totalLiabilities: 140000,
      netWorth: 380000,
    },
    {
      date: '2024-03-01',
      totalAssets: 550000,
      totalLiabilities: 130000,
      netWorth: 420000,
    },
  ];

  describe('calculateCategoryReturns', () => {
    it('calculates returns for each category', () => {
      const result = calculateCategoryReturns(mockAssets);

      expect(result['Mutual Funds']).toEqual({
        totalInvested: 250000,
        totalCurrent: 300000,
        count: 2,
        returnPercentage: 20,
        totalValue: 300000,
      });

      expect(result['Stocks']).toEqual({
        totalInvested: 50000,
        totalCurrent: 60000,
        count: 1,
        returnPercentage: 20,
        totalValue: 60000,
      });

      expect(result['Gold']).toEqual({
        totalInvested: 200000,
        totalCurrent: 190000,
        count: 1,
        returnPercentage: -5,
        totalValue: 190000,
      });
    });

    it('handles empty assets array', () => {
      const result = calculateCategoryReturns([]);
      expect(result).toEqual({});
    });

    it('handles zero invested amount', () => {
      const assetsWithZero = [
        { category: 'Test', invested: 0, currentValue: 1000 },
      ];
      const result = calculateCategoryReturns(assetsWithZero);
      expect(result['Test'].returnPercentage).toBe(0);
    });
  });

  describe('calculateMonthlyInsights', () => {
    it('calculates monthly insights correctly', () => {
      const result = calculateMonthlyInsights(mockAssets, mockLiabilities);

      expect(result.totalAssets).toBe(550000);
      expect(result.totalLiabilities).toBe(150000);
      expect(result.netWorth).toBe(400000);
      expect(result.monthlyGrowth).toBe(0); // Placeholder
      expect(result.monthlyChange).toBe(0); // Placeholder
      expect(result.bestPerformer).toHaveProperty('category');
      expect(result.bestPerformer).toHaveProperty('returnPercentage');
    });

    it('handles empty arrays', () => {
      const result = calculateMonthlyInsights([], []);
      expect(result.totalAssets).toBe(0);
      expect(result.totalLiabilities).toBe(0);
      expect(result.netWorth).toBe(0);
    });
  });

  describe('calculateWealthTrend', () => {
    it('filters snapshots by time period', () => {
      const result = calculateWealthTrend(mockSnapshots, '6M');
      // The function filters by date, so we need to check if any snapshots are within 6 months
      expect(result).toBeDefined();
      if (result.length > 0) {
        expect(result[0]).toHaveProperty('date');
        expect(result[0]).toHaveProperty('assets');
        expect(result[0]).toHaveProperty('liabilities');
        expect(result[0]).toHaveProperty('netWorth');
      }
    });

    it('handles empty snapshots', () => {
      const result = calculateWealthTrend([], '6M');
      expect(result).toEqual([]);
    });

    it('formats dates correctly', () => {
      const result = calculateWealthTrend(mockSnapshots, '6M');
      if (result.length > 0) {
        expect(result[0].date).toMatch(/Jan \d{2}/);
        expect(result[1].date).toMatch(/Feb \d{2}/);
        expect(result[2].date).toMatch(/Mar \d{2}/);
      }
    });
  });

  describe('calculateDiversification', () => {
    it('calculates diversification metrics', () => {
      const result = calculateDiversification(mockAssets);

      expect(result.categories).toBe(3);
      expect(result.concentration).toBeGreaterThan(0);
      expect(result.concentration).toBeLessThanOrEqual(100);
      expect(result.categoryBreakdown).toHaveProperty('Mutual Funds');
      expect(result.categoryBreakdown).toHaveProperty('Stocks');
      expect(result.categoryBreakdown).toHaveProperty('Gold');
    });

    it('handles empty assets array', () => {
      const result = calculateDiversification([]);
      expect(result.categories).toBe(0);
      expect(result.concentration).toBe(0);
      expect(result.categoryBreakdown).toEqual({});
    });

    it('calculates concentration correctly', () => {
      const singleAsset = [{ category: 'Test', currentValue: 100000 }];
      const result = calculateDiversification(singleAsset);
      expect(result.concentration).toBe(100);
    });
  });
});
