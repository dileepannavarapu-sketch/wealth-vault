import {
  ASSET_CATEGORIES,
  LIABILITY_TYPES,
  FORM_FIELDS,
  INTEREST_RATE,
  VALIDATION_MESSAGES,
} from '../constants';

/**
 * Validate asset data
 * @param {Object} asset - Asset object to validate
 * @returns {Object} Validation result with isValid and errors
 */
export const validateAsset = (asset) => {
  const errors = {};

  // Required field validations
  if (!asset[FORM_FIELDS.NAME] || asset[FORM_FIELDS.NAME].trim() === '') {
    errors[FORM_FIELDS.NAME] = VALIDATION_MESSAGES.REQUIRED.NAME;
  }

  if (
    !asset[FORM_FIELDS.CATEGORY] ||
    asset[FORM_FIELDS.CATEGORY].trim() === ''
  ) {
    errors[FORM_FIELDS.CATEGORY] = VALIDATION_MESSAGES.REQUIRED.CATEGORY;
  }

  if (!asset[FORM_FIELDS.INVESTED] || asset[FORM_FIELDS.INVESTED] < 0) {
    errors[FORM_FIELDS.INVESTED] = VALIDATION_MESSAGES.REQUIRED.INVESTED;
  }

  if (
    !asset[FORM_FIELDS.CURRENT_VALUE] ||
    asset[FORM_FIELDS.CURRENT_VALUE] < 0
  ) {
    errors[FORM_FIELDS.CURRENT_VALUE] =
      VALIDATION_MESSAGES.REQUIRED.CURRENT_VALUE;
  }

  // Interest-bearing asset validations (FD and Lending)
  const isInterestBearingAsset =
    asset[FORM_FIELDS.CATEGORY] === ASSET_CATEGORIES.FD ||
    asset[FORM_FIELDS.CATEGORY] === ASSET_CATEGORIES.LENDING;

  if (isInterestBearingAsset) {
    if (
      !asset[FORM_FIELDS.INTEREST_RATE] ||
      asset[FORM_FIELDS.INTEREST_RATE] <= INTEREST_RATE.MIN
    ) {
      errors[FORM_FIELDS.INTEREST_RATE] =
        VALIDATION_MESSAGES.DYNAMIC.INTEREST_RATE_REQUIRED(
          asset[FORM_FIELDS.CATEGORY]
        );
    }

    if (!asset[FORM_FIELDS.START_DATE]) {
      errors[FORM_FIELDS.START_DATE] =
        VALIDATION_MESSAGES.DYNAMIC.START_DATE_REQUIRED(
          asset[FORM_FIELDS.CATEGORY]
        );
    } else {
      const startDate = new Date(asset[FORM_FIELDS.START_DATE]);
      const today = new Date();
      if (startDate > today) {
        errors[FORM_FIELDS.START_DATE] =
          VALIDATION_MESSAGES.INVALID.START_DATE_FUTURE;
      }
    }

    // FD-specific: Optional maturity date validation
    if (
      asset[FORM_FIELDS.CATEGORY] === ASSET_CATEGORIES.FD &&
      asset[FORM_FIELDS.MATURITY_DATE]
    ) {
      const startDate = new Date(asset[FORM_FIELDS.START_DATE]);
      const maturityDate = new Date(asset[FORM_FIELDS.MATURITY_DATE]);
      if (maturityDate <= startDate) {
        errors[FORM_FIELDS.MATURITY_DATE] =
          VALIDATION_MESSAGES.INVALID.MATURITY_DATE_BEFORE_START;
      }
    }

    // Lending-specific: Tenure years validation
    if (asset[FORM_FIELDS.CATEGORY] === ASSET_CATEGORIES.LENDING) {
      if (
        !asset[FORM_FIELDS.TENURE_YEARS] ||
        asset[FORM_FIELDS.TENURE_YEARS] <= 0
      ) {
        errors[FORM_FIELDS.TENURE_YEARS] =
          'Tenure in years is required for lending and must be positive';
      }
    }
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

  if (
    !liability[FORM_FIELDS.NAME] ||
    liability[FORM_FIELDS.NAME].trim() === ''
  ) {
    errors[FORM_FIELDS.NAME] = 'Liability name is required';
  }

  if (
    !liability[FORM_FIELDS.TYPE] ||
    liability[FORM_FIELDS.TYPE].trim() === ''
  ) {
    errors[FORM_FIELDS.TYPE] = VALIDATION_MESSAGES.REQUIRED.TYPE;
  }

  if (
    !liability[FORM_FIELDS.PRINCIPAL] ||
    liability[FORM_FIELDS.PRINCIPAL] < 0
  ) {
    errors[FORM_FIELDS.PRINCIPAL] = VALIDATION_MESSAGES.REQUIRED.PRINCIPAL;
  }

  if (
    !liability[FORM_FIELDS.OUTSTANDING] ||
    liability[FORM_FIELDS.OUTSTANDING] < 0
  ) {
    errors[FORM_FIELDS.OUTSTANDING] = VALIDATION_MESSAGES.REQUIRED.OUTSTANDING;
  }

  if (
    liability[FORM_FIELDS.INTEREST_RATE] &&
    liability[FORM_FIELDS.INTEREST_RATE] < 0
  ) {
    errors[FORM_FIELDS.INTEREST_RATE] =
      'Interest rate must be a positive number';
  }

  if (liability[FORM_FIELDS.EMI] && liability[FORM_FIELDS.EMI] < 0) {
    errors[FORM_FIELDS.EMI] = VALIDATION_MESSAGES.REQUIRED.EMI;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Asset categories array for form dropdowns
 */
export const ASSET_CATEGORIES_ARRAY = Object.values(ASSET_CATEGORIES);

/**
 * Liability types array for form dropdowns
 */
export const LIABILITY_TYPES_ARRAY = Object.values(LIABILITY_TYPES);
