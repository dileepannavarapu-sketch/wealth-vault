export const ASSET_CATEGORIES = {
  MUTUAL_FUNDS: 'Mutual Funds',
  GOLD: 'Gold',
  LENDING: 'Lending',
  LAND: 'Land',
  STOCKS: 'Stocks',
  REAL_ESTATE: 'Real Estate',
  FD: 'FD',
  OTHER: 'Other',
};

export const LIABILITY_TYPES = {
  PERSONAL_LOAN: 'Personal Loan',
  HOME_LOAN: 'Home Loan',
  CAR_LOAN: 'Car Loan',
  CREDIT_CARD: 'Credit Card',
  OTHER: 'Other',
};

export const FORM_FIELDS = {
  NAME: 'name',
  CATEGORY: 'category',
  INVESTED: 'invested',
  CURRENT_VALUE: 'currentValue',
  INTEREST_RATE: 'interestRate',
  START_DATE: 'startDate',
  MATURITY_DATE: 'maturityDate',
  TENURE_YEARS: 'tenureYears',
  NOTES: 'notes',
  PRINCIPAL: 'principal',
  OUTSTANDING: 'outstanding',
  EMI: 'emi',
  TYPE: 'type',
};

export const INTEREST_RATE = {
  MIN: 0,
  MAX: 50,
  STEP: 0.01,
  DEFAULT_FD: 7.5,
  DEFAULT_LENDING: 12.0,
};

export const FINANCIAL = {
  DECIMAL_PLACES: 2,
  ROUNDING_FACTOR: 100,
  DAYS_PER_YEAR: 365.25,
  MONTHS_PER_YEAR: 12,
};

export const VALIDATION_MESSAGES = {
  REQUIRED: {
    NAME: 'Asset name is required',
    CATEGORY: 'Category is required',
    INVESTED: 'Invested amount must be a positive number',
    CURRENT_VALUE: 'Current value must be a positive number',
    INTEREST_RATE: 'Interest rate is required and must be positive',
    START_DATE: 'Start date is required',
    PRINCIPAL: 'Principal amount must be a positive number',
    OUTSTANDING: 'Outstanding amount must be a positive number',
    EMI: 'EMI must be a positive number',
    TYPE: 'Type is required',
  },
  INVALID: {
    START_DATE_FUTURE: 'Start date cannot be in the future',
    MATURITY_DATE_BEFORE_START: 'Maturity date must be after start date',
    INTEREST_RATE_RANGE: 'Interest rate must be between 0 and 20%',
    INTEREST_RATE_TOO_HIGH: 'Interest rate cannot exceed 50% for lending',
    TENURE_TOO_SHORT: 'Tenure must be at least 0.1 years (1.2 months)',
    INVESTED_AMOUNT_TOO_LOW: 'Invested amount must be at least ₹1',
    CURRENT_VALUE_TOO_LOW: 'Current value must be at least ₹0',
  },
  DYNAMIC: {
    INTEREST_RATE_REQUIRED: (category) =>
      `Interest rate is required for ${category} and must be positive`,
    START_DATE_REQUIRED: (category) => `Start date is required for ${category}`,
  },
};

export const GOAL_STATUS_COLORS = {
  completed: '#10b981',
  'on-track': '#10b981',
  'at-risk': '#f59e0b',
  behind: '#f59e0b',
  overdue: '#ef4444',
};

export const GOAL_STATUS_TEXT = {
  completed: 'Completed',
  'on-track': 'On Track',
  'at-risk': 'At Risk',
  behind: 'Behind',
  overdue: 'Overdue',
};
