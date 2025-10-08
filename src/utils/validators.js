/**
 * Validate asset data
 * @param {Object} asset - Asset object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateAsset = (asset) => {
  const errors = {};

  if (!asset.name || asset.name.trim() === '') {
    errors.name = 'Asset name is required';
  }

  if (!asset.category || asset.category.trim() === '') {
    errors.category = 'Category is required';
  }

  if (
    asset.invested === undefined ||
    asset.invested === null ||
    asset.invested < 0
  ) {
    errors.invested = 'Invested amount must be a positive number';
  }

  if (
    asset.currentValue === undefined ||
    asset.currentValue === null ||
    asset.currentValue < 0
  ) {
    errors.currentValue = 'Current value must be a positive number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate liability data
 * @param {Object} liability - Liability object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateLiability = (liability) => {
  const errors = {};

  if (!liability.name || liability.name.trim() === '') {
    errors.name = 'Liability name is required';
  }

  if (!liability.type || liability.type.trim() === '') {
    errors.type = 'Type is required';
  }

  if (
    liability.principal === undefined ||
    liability.principal === null ||
    liability.principal < 0
  ) {
    errors.principal = 'Principal amount must be a positive number';
  }

  if (
    liability.outstanding === undefined ||
    liability.outstanding === null ||
    liability.outstanding < 0
  ) {
    errors.outstanding = 'Outstanding amount must be a positive number';
  }

  if (
    liability.interestRate !== undefined &&
    liability.interestRate !== null &&
    liability.interestRate < 0
  ) {
    errors.interestRate = 'Interest rate must be a positive number';
  }

  if (
    liability.emi !== undefined &&
    liability.emi !== null &&
    liability.emi < 0
  ) {
    errors.emi = 'EMI must be a positive number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Asset categories
 */
export const ASSET_CATEGORIES = [
  'Mutual Funds',
  'Gold',
  'Lending',
  'Land',
  'Stocks',
  'Real Estate',
  'Other',
];

/**
 * Liability types
 */
export const LIABILITY_TYPES = [
  'Personal Loan',
  'Home Loan',
  'Car Loan',
  'Credit Card',
  'Other',
];
