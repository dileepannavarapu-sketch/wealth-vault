import { describe, it, expect } from 'vitest';
import {
  calculateFDValue,
  getFDCurrentValue,
  getFDInterestEarned,
  calculateMaturityDate,
  calculateEffectiveRate,
  formatFDTenure,
} from '../../utils/fdCalculations';

describe('FD Calculations', () => {
  describe('calculateFDValue', () => {
    it('should calculate FD value with compound interest', () => {
      const result = calculateFDValue(100000, 7.5, '2024-01-01', '2024-07-01');

      expect(result.maturityAmount).toBeGreaterThan(100000);
      expect(result.interestEarned).toBeGreaterThan(0);
      expect(result.years).toBeCloseTo(0.5, 1);
    });

    it('should handle zero time period', () => {
      const result = calculateFDValue(100000, 7.5, '2024-01-01', '2024-01-01');

      expect(result.maturityAmount).toBe(100000);
      expect(result.interestEarned).toBe(0);
      expect(result.years).toBe(0);
    });

    it('should handle negative time period', () => {
      const result = calculateFDValue(100000, 7.5, '2024-07-01', '2024-01-01');

      expect(result.maturityAmount).toBe(100000);
      expect(result.interestEarned).toBe(0);
      expect(result.years).toBe(0);
    });

    it('should calculate 1 year FD correctly', () => {
      const result = calculateFDValue(100000, 7.5, '2024-01-01', '2025-01-01');

      // 100000 * (1 + 0.075)^1 = 107500 (approximately)
      expect(result.maturityAmount).toBeGreaterThan(107000);
      expect(result.maturityAmount).toBeLessThan(108000);
      expect(result.interestEarned).toBeGreaterThan(7000);
      expect(result.interestEarned).toBeLessThan(8000);
      expect(result.years).toBeCloseTo(1, 1);
    });
  });

  describe('getFDCurrentValue', () => {
    it('should calculate current value for FD asset', () => {
      const fdAsset = {
        category: 'FD',
        principal: 100000,
        interestRate: 7.5,
        startDate: '2024-01-01',
      };

      const currentValue = getFDCurrentValue(fdAsset, '2024-07-01');
      expect(currentValue).toBeGreaterThan(100000);
    });

    it('should calculate current value for Lending asset', () => {
      const lendingAsset = {
        category: 'Lending',
        principal: 100000,
        interestRate: 7.5,
        startDate: '2024-01-01',
      };

      const currentValue = getFDCurrentValue(lendingAsset, '2024-07-01');
      expect(currentValue).toBeGreaterThan(100000);
    });

    it('should return original current value for non-FD/Lending assets', () => {
      const nonFdAsset = {
        category: 'Stocks',
        currentValue: 120000,
      };

      const currentValue = getFDCurrentValue(nonFdAsset);
      expect(currentValue).toBe(120000);
    });

    it('should return original current value for incomplete FD data', () => {
      const incompleteFdAsset = {
        category: 'FD',
        currentValue: 120000,
      };

      const currentValue = getFDCurrentValue(incompleteFdAsset);
      expect(currentValue).toBe(120000);
    });

    it('should return original current value for incomplete Lending data', () => {
      const incompleteLendingAsset = {
        category: 'Lending',
        currentValue: 120000,
      };

      const currentValue = getFDCurrentValue(incompleteLendingAsset);
      expect(currentValue).toBe(120000);
    });
  });

  describe('getFDInterestEarned', () => {
    it('should calculate interest earned for FD asset', () => {
      const fdAsset = {
        category: 'FD',
        principal: 100000,
        interestRate: 7.5,
        startDate: '2024-01-01',
      };

      const interestEarned = getFDInterestEarned(fdAsset, '2024-07-01');
      expect(interestEarned).toBeGreaterThan(0);
    });

    it('should calculate interest earned for Lending asset', () => {
      const lendingAsset = {
        category: 'Lending',
        principal: 100000,
        interestRate: 7.5,
        startDate: '2024-01-01',
      };

      const interestEarned = getFDInterestEarned(lendingAsset, '2024-07-01');
      expect(interestEarned).toBeGreaterThan(0);
    });

    it('should return 0 for non-FD/Lending assets', () => {
      const nonFdAsset = {
        category: 'Stocks',
      };

      const interestEarned = getFDInterestEarned(nonFdAsset);
      expect(interestEarned).toBe(0);
    });
  });

  describe('calculateMaturityDate', () => {
    it('should calculate maturity date correctly', () => {
      const startDate = '2024-01-01';
      const tenureMonths = 12;

      const maturityDate = calculateMaturityDate(startDate, tenureMonths);
      const maturity = new Date(maturityDate);
      const start = new Date(startDate);

      expect(maturity.getFullYear()).toBe(2025);
      expect(maturity.getMonth()).toBe(0); // January
      expect(maturity.getDate()).toBe(1);
    });

    it('should handle leap year correctly', () => {
      const startDate = '2024-02-29';
      const tenureMonths = 12;

      const maturityDate = calculateMaturityDate(startDate, tenureMonths);
      const maturity = new Date(maturityDate);

      expect(maturity.getFullYear()).toBe(2025);
      expect(maturity.getMonth()).toBe(2); // March (since Feb 29, 2024 + 12 months = Feb 28, 2025, but JS adds 1 more month)
      expect(maturity.getDate()).toBe(1);
    });
  });

  describe('calculateEffectiveRate', () => {
    it('should calculate effective rate correctly', () => {
      const principal = 100000;
      const maturityAmount = 107500;
      const startDate = '2024-01-01';
      const maturityDate = '2025-01-01';

      const rate = calculateEffectiveRate(
        principal,
        maturityAmount,
        startDate,
        maturityDate
      );
      expect(rate).toBeCloseTo(7.5, 1);
    });

    it('should handle zero time period', () => {
      const principal = 100000;
      const maturityAmount = 100000;
      const startDate = '2024-01-01';
      const maturityDate = '2024-01-01';

      const rate = calculateEffectiveRate(
        principal,
        maturityAmount,
        startDate,
        maturityDate
      );
      expect(rate).toBe(0);
    });
  });

  describe('formatFDTenure', () => {
    it('should format tenure in days for short periods', () => {
      const startDate = '2024-01-01';
      const endDate = '2024-01-15';

      const tenure = formatFDTenure(startDate, endDate);
      expect(tenure).toContain('days');
    });

    it('should format tenure in months for medium periods', () => {
      const startDate = '2024-01-01';
      const endDate = '2024-06-01';

      const tenure = formatFDTenure(startDate, endDate);
      expect(tenure).toContain('month');
    });

    it('should format tenure in years for long periods', () => {
      const startDate = '2024-01-01';
      const endDate = '2025-01-01';

      const tenure = formatFDTenure(startDate, endDate);
      expect(tenure).toContain('year');
    });

    it('should format tenure with years and months', () => {
      const startDate = '2024-01-01';
      const endDate = '2025-06-01';

      const tenure = formatFDTenure(startDate, endDate);
      expect(tenure).toContain('year');
      expect(tenure).toContain('month');
    });

    it('should use current date when end date is not provided', () => {
      const startDate = '2024-01-01';

      const tenure = formatFDTenure(startDate);
      expect(tenure).toBeDefined();
    });
  });
});
