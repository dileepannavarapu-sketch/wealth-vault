import { describe, it, expect } from 'vitest';
import {
  validateAsset,
  validateLiability,
  ASSET_CATEGORIES_ARRAY,
  LIABILITY_TYPES_ARRAY,
} from '../../utils/validators';

describe('validators', () => {
  describe('validateAsset', () => {
    it('should validate correct asset data', () => {
      const asset = {
        name: 'HDFC Mutual Fund',
        category: 'Mutual Funds',
        invested: 100000,
        currentValue: 120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });

    it('should return error for missing name', () => {
      const asset = {
        name: '',
        category: 'Mutual Funds',
        invested: 100000,
        currentValue: 120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBe('Asset name is required');
    });

    it('should return error for missing category', () => {
      const asset = {
        name: 'HDFC Mutual Fund',
        category: '',
        invested: 100000,
        currentValue: 120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(false);
      expect(result.errors.category).toBe('Category is required');
    });

    it('should return error for negative invested amount', () => {
      const asset = {
        name: 'HDFC Mutual Fund',
        category: 'Mutual Funds',
        invested: -100000,
        currentValue: 120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(false);
      expect(result.errors.invested).toBe(
        'Invested amount must be a positive number'
      );
    });

    it('should return error for negative current value', () => {
      const asset = {
        name: 'HDFC Mutual Fund',
        category: 'Mutual Funds',
        invested: 100000,
        currentValue: -120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(false);
      expect(result.errors.currentValue).toBe(
        'Current value must be a positive number'
      );
    });

    it('should return multiple errors', () => {
      const asset = {
        name: '',
        category: '',
        invested: -100000,
        currentValue: -120000,
      };
      const result = validateAsset(asset);
      expect(result.isValid).toBe(false);
      expect(Object.keys(result.errors)).toHaveLength(4);
    });
  });

  describe('validateLiability', () => {
    it('should validate correct liability data', () => {
      const liability = {
        name: 'Personal Loan',
        type: 'Personal Loan',
        principal: 500000,
        outstanding: 200000,
        interestRate: 10.5,
        emi: 15000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });

    it('should return error for missing name', () => {
      const liability = {
        name: '',
        type: 'Personal Loan',
        principal: 500000,
        outstanding: 200000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBe('Liability name is required');
    });

    it('should return error for missing type', () => {
      const liability = {
        name: 'Personal Loan',
        type: '',
        principal: 500000,
        outstanding: 200000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.type).toBe('Type is required');
    });

    it('should return error for negative principal', () => {
      const liability = {
        name: 'Personal Loan',
        type: 'Personal Loan',
        principal: -500000,
        outstanding: 200000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.principal).toBe(
        'Principal amount must be a positive number'
      );
    });

    it('should return error for negative outstanding', () => {
      const liability = {
        name: 'Personal Loan',
        type: 'Personal Loan',
        principal: 500000,
        outstanding: -200000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.outstanding).toBe(
        'Outstanding amount must be a positive number'
      );
    });

    it('should return error for negative interest rate', () => {
      const liability = {
        name: 'Personal Loan',
        type: 'Personal Loan',
        principal: 500000,
        outstanding: 200000,
        interestRate: -10.5,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.interestRate).toBe(
        'Interest rate must be a positive number'
      );
    });

    it('should return error for negative EMI', () => {
      const liability = {
        name: 'Personal Loan',
        type: 'Personal Loan',
        principal: 500000,
        outstanding: 200000,
        emi: -15000,
      };
      const result = validateLiability(liability);
      expect(result.isValid).toBe(false);
      expect(result.errors.emi).toBe('EMI must be a positive number');
    });
  });

  describe('constants', () => {
    it('should have correct asset categories', () => {
      expect(ASSET_CATEGORIES_ARRAY).toEqual([
        'Mutual Funds',
        'Gold',
        'Lending',
        'Land',
        'Stocks',
        'Real Estate',
        'FD',
        'Other',
      ]);
    });

    it('should have correct liability types', () => {
      expect(LIABILITY_TYPES_ARRAY).toEqual([
        'Personal Loan',
        'Home Loan',
        'Car Loan',
        'Credit Card',
        'Other',
      ]);
    });
  });
});
