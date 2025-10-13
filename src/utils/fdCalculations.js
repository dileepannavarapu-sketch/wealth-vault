import { ASSET_CATEGORIES, FINANCIAL } from '../constants';

/**
 * Fixed Deposit (FD) calculation utilities
 */

/**
 * Calculate FD maturity amount using compound interest
 * @param {number} principal - Initial investment amount
 * @param {number} interestRate - Annual interest rate (as percentage, e.g., 7.5 for 7.5%)
 * @param {string} startDate - FD start date (ISO string)
 * @param {string} endDate - FD end date (ISO string, defaults to current date)
 * @returns {Object} Calculation result with maturity amount and interest earned
 */
export const calculateFDValue = (
  principal,
  interestRate,
  startDate,
  endDate = new Date().toISOString()
) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Calculate time difference in years
  const timeDiff = end.getTime() - start.getTime();
  const years = timeDiff / (1000 * 60 * 60 * 24 * FINANCIAL.DAYS_PER_YEAR); // Account for leap years

  if (years < 0) {
    return {
      maturityAmount: principal,
      interestEarned: 0,
      years: 0,
    };
  }

  // Convert percentage to decimal
  const rate = interestRate / 100;

  // Calculate compound interest: A = P(1 + r)^t
  const maturityAmount = principal * Math.pow(1 + rate, years);
  const interestEarned = maturityAmount - principal;

  return {
    maturityAmount:
      Math.round(maturityAmount * FINANCIAL.ROUNDING_FACTOR) /
      FINANCIAL.ROUNDING_FACTOR, // Round to 2 decimal places
    interestEarned:
      Math.round(interestEarned * FINANCIAL.ROUNDING_FACTOR) /
      FINANCIAL.ROUNDING_FACTOR,
    years:
      Math.round(years * FINANCIAL.ROUNDING_FACTOR) / FINANCIAL.ROUNDING_FACTOR,
  };
};

/**
 * Calculate FD/Lending value for a specific date
 * @param {Object} asset - Asset object (FD or Lending)
 * @param {string} asOfDate - Date to calculate value for (ISO string)
 * @returns {number} Current value of the asset
 */
export const getFDCurrentValue = (
  asset,
  asOfDate = new Date().toISOString()
) => {
  if (
    asset.category !== ASSET_CATEGORIES.FD &&
    asset.category !== ASSET_CATEGORIES.LENDING
  ) {
    return asset.currentValue || 0;
  }

  const { principal, interestRate, startDate, tenureYears } = asset;

  if (!principal || !interestRate || !startDate) {
    return asset.currentValue || 0;
  }

  // For lending with tenure years, calculate maturity date
  let endDate = asOfDate;
  if (asset.category === ASSET_CATEGORIES.LENDING && tenureYears) {
    const start = new Date(startDate);
    const maturityDate = new Date(start);
    maturityDate.setFullYear(start.getFullYear() + tenureYears);
    endDate = maturityDate.toISOString();
  }

  const result = calculateFDValue(principal, interestRate, startDate, endDate);
  return result.maturityAmount;
};

/**
 * Calculate FD/Lending interest earned so far
 * @param {Object} asset - Asset object (FD or Lending)
 * @param {string} asOfDate - Date to calculate interest for (ISO string)
 * @returns {number} Interest earned so far
 */
export const getFDInterestEarned = (
  asset,
  asOfDate = new Date().toISOString()
) => {
  if (
    asset.category !== ASSET_CATEGORIES.FD &&
    asset.category !== ASSET_CATEGORIES.LENDING
  ) {
    return 0;
  }

  const { principal, interestRate, startDate } = asset;

  if (!principal || !interestRate || !startDate) {
    return 0;
  }

  const result = calculateFDValue(principal, interestRate, startDate, asOfDate);
  return result.interestEarned;
};

/**
 * Calculate FD maturity date based on tenure
 * @param {string} startDate - FD start date (ISO string)
 * @param {number} tenureMonths - FD tenure in months
 * @returns {string} Maturity date (ISO string)
 */
export const calculateMaturityDate = (startDate, tenureMonths) => {
  const start = new Date(startDate);
  const maturity = new Date(start);
  maturity.setMonth(maturity.getMonth() + tenureMonths);
  return maturity.toISOString();
};

/**
 * Calculate effective annual interest rate for FD
 * @param {number} principal - Initial investment
 * @param {number} maturityAmount - Maturity amount
 * @param {string} startDate - FD start date
 * @param {string} maturityDate - FD maturity date
 * @returns {number} Effective annual interest rate (percentage)
 */
export const calculateEffectiveRate = (
  principal,
  maturityAmount,
  startDate,
  maturityDate
) => {
  const start = new Date(startDate);
  const end = new Date(maturityDate);
  const years =
    (end.getTime() - start.getTime()) /
    (1000 * 60 * 60 * 24 * FINANCIAL.DAYS_PER_YEAR);

  if (years <= 0) return 0;

  // A = P(1 + r)^t => r = (A/P)^(1/t) - 1
  const rate = Math.pow(maturityAmount / principal, 1 / years) - 1;
  return rate * 100; // Convert to percentage
};

/**
 * Format FD tenure for display
 * @param {string} startDate - FD start date
 * @param {string} maturityDate - FD maturity date (optional)
 * @returns {string} Formatted tenure string
 */
export const formatFDTenure = (startDate, maturityDate = null) => {
  const start = new Date(startDate);
  const end = maturityDate ? new Date(maturityDate) : new Date();

  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 30) {
    return `${diffDays} days`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? 's' : ''}`;
  } else {
    const years = Math.floor(diffDays / 365);
    const remainingMonths = Math.floor((diffDays % 365) / 30);
    let result = `${years} year${years > 1 ? 's' : ''}`;
    if (remainingMonths > 0) {
      result += ` ${remainingMonths} month${remainingMonths > 1 ? 's' : ''}`;
    }
    return result;
  }
};
