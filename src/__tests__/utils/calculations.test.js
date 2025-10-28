
import { describe, it, expect } from 'vitest';
import {
  calculateReturnPercentage,
  calculateTotalAssets,
  calculateTotalLiabilities,
  calculateNetWorth,
  calculateAssetAllocation,
  formatCurrency,
  formatPercentage,
} from '../../utils/calculations';

describe('calculations', () => {
  describe('calculateReturnPercentage', () => {
    it('should calculate positive return percentage', () => {
      const result = calculateReturnPercentage(100000, 120000);
      expect(result).toBe(20);
    });

    it('should calculate negative return percentage', () => {
      const result = calculateReturnPercentage(100000, 80000);
      expect(result).toBe(-20);
    });

    it('should handle zero invested amount', () => {
      const result = calculateReturnPercentage(0, 100000);
      expect(result).toBe(0);
    });

    it('should handle zero return', () => {
      const result = calculateReturnPercentage(100000, 100000);
      expect(result).toBe(0);
    });
  });

  describe('calculateTotalAssets', () => {
    it('should calculate total assets correctly', () => {
      const assets = [
        { currentValue: 100000 },
        { currentValue: 200000 },
        { currentValue: 50000 },
      ];
      const result = calculateTotalAssets(assets);
      expect(result).toBe(350000);
    });

    it('should handle empty assets array', () => {
      const result = calculateTotalAssets([]);
      expect(result).toBe(0);
    });

    it('should handle assets with undefined currentValue', () => {
      const assets = [
        { currentValue: 100000 },
        { currentValue: undefined },
        { currentValue: 50000 },
      ];
      const result = calculateTotalAssets(assets);
      expect(result).toBe(150000);
    });
  });

  describe('calculateTotalLiabilities', () => {
    it('should calculate total liabilities correctly', () => {
      const liabilities = [
        { outstanding: 50000 },
        { outstanding: 100000 },
        { outstanding: 25000 },
      ];
      const result = calculateTotalLiabilities(liabilities);
      expect(result).toBe(175000);
    });

    it('should handle empty liabilities array', () => {
      const result = calculateTotalLiabilities([]);
      expect(result).toBe(0);
    });
  });

  describe('calculateNetWorth', () => {
    it('should calculate positive net worth', () => {
      const result = calculateNetWorth(500000, 200000);
      expect(result).toBe(300000);
    });

    it('should calculate negative net worth', () => {
      const result = calculateNetWorth(200000, 500000);
      expect(result).toBe(-300000);
    });

    it('should handle zero net worth', () => {
      const result = calculateNetWorth(300000, 300000);
      expect(result).toBe(0);
    });
  });

  describe('calculateAssetAllocation', () => {
    it('should calculate asset allocation correctly', () => {
      const assets = [
        { category: 'Gold', currentValue: 100000 },
        { category: 'Stocks', currentValue: 200000 },
        { category: 'Gold', currentValue: 50000 },
      ];
      const result = calculateAssetAllocation(assets);

      expect(result).toHaveLength(2);
      expect(result.find((item) => item.category === 'Gold')).toEqual({
        category: 'Gold',
        value: 150000,
        percentage: 42.857142857142854,
      });
      expect(result.find((item) => item.category === 'Stocks')).toEqual({
        category: 'Stocks',
        value: 200000,
        percentage: 57.14285714285714,
      });
    });

    it('should handle empty assets array', () => {
      const result = calculateAssetAllocation([]);
      expect(result).toEqual([]);
    });

    it('should handle assets with zero total value', () => {
      const assets = [
        { category: 'Gold', currentValue: 0 },
        { category: 'Stocks', currentValue: 0 },
      ];
      const result = calculateAssetAllocation(assets);
      expect(result).toEqual([]);
    });
  });

  describe('formatCurrency', () => {
    it('should format currency correctly', () => {
      const result = formatCurrency(100000);
      expect(result).toBe('₹1,00,000');
    });

    it('should handle zero amount', () => {
      const result = formatCurrency(0);
      expect(result).toBe('₹0');
    });

    it('should handle negative amount', () => {
      const result = formatCurrency(-50000);
      expect(result).toBe('-₹50,000');
    });
  });

  describe('formatPercentage', () => {
    it('should format percentage correctly', () => {
      const result = formatPercentage(15.6789);
      expect(result).toBe('15.68%');
    });

    it('should handle zero percentage', () => {
      const result = formatPercentage(0);
      expect(result).toBe('0.00%');
    });

    it('should handle negative percentage', () => {
      const result = formatPercentage(-10.5);
      expect(result).toBe('-10.50%');
    });
  });
});
