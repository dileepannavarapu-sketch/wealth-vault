/**
 * Application constants
 * Centralized location for all magic strings, numbers, and configuration values
 */

// Asset Categories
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

// Liability Types
export const LIABILITY_TYPES = {
  PERSONAL_LOAN: 'Personal Loan',
  HOME_LOAN: 'Home Loan',
  CAR_LOAN: 'Car Loan',
  CREDIT_CARD: 'Credit Card',
  OTHER: 'Other',
};

// Goal Categories
export const GOAL_CATEGORIES = {
  HOUSING: 'housing',
  CAR: 'car',
  EDUCATION: 'education',
  EMERGENCY: 'emergency',
  RETIREMENT: 'retirement',
  OTHER: 'other',
};

// Goal Priorities
export const GOAL_PRIORITIES = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
};

// Form Field Names
export const FORM_FIELDS = {
  NAME: 'name',
  CATEGORY: 'category',
  INVESTED: 'invested',
  CURRENT_VALUE: 'currentValue',
  INTEREST_RATE: 'interestRate',
  START_DATE: 'startDate',
  MATURITY_DATE: 'maturityDate',
  TENURE_YEARS: 'tenureYears', // New field for number of years
  NOTES: 'notes',
  PRINCIPAL: 'principal',
  OUTSTANDING: 'outstanding',
  EMI: 'emi',
  TYPE: 'type',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  ASSETS: 'wealth-tracker-assets',
  LIABILITIES: 'wealth-tracker-liabilities',
  GOALS: 'wealth-tracker-goals',
  SNAPSHOTS: 'wealth-tracker-snapshots',
  BUDGET: 'wealth-tracker-budget',
};

// Modal Types
export const MODAL_TYPES = {
  ASSET: 'asset',
  LIABILITY: 'liability',
  GOAL: 'goal',
  BUDGET: 'budget',
};

// Button Variants
export const BUTTON_VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  DANGER: 'danger',
  OUTLINE: 'outline',
};

// Button Sizes
export const BUTTON_SIZES = {
  SMALL: 'sm',
  MEDIUM: 'md',
  LARGE: 'lg',
};

// Interest Rate Constraints
export const INTEREST_RATE = {
  MIN: 0,
  MAX: 50, // Updated for lending up to 50%
  STEP: 0.01,
  DEFAULT_FD: 7.5,
  DEFAULT_LENDING: 12.0,
};

// Date Constraints
export const DATE_CONSTRAINTS = {
  MAX_FUTURE_DAYS: 0, // Start date cannot be in future
  MIN_TENURE_MONTHS: 1,
  MAX_TENURE_MONTHS: 60,
};

// Financial Calculations
export const FINANCIAL = {
  DECIMAL_PLACES: 2,
  ROUNDING_FACTOR: 100,
  DAYS_PER_YEAR: 365.25,
  MONTHS_PER_YEAR: 12,
};

// Chart Colors (Dark Theme)
export const CHART_COLORS = {
  ASSETS: '#10b981', // green-500
  LIABILITIES: '#ef4444', // red-500
  NET_WORTH: '#3b82f6', // blue-500
  POSITIVE: '#10b981', // green-500
  NEGATIVE: '#ef4444', // red-500
  NEUTRAL: '#6b7280', // gray-500
  BACKGROUND: '#1e293b', // dark-800
  GRID: '#334155', // dark-700
  TEXT: '#d1d5db', // gray-300
};

// Validation Messages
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
  },
  DYNAMIC: {
    INTEREST_RATE_REQUIRED: (category) =>
      `Interest rate is required for ${category} and must be positive`,
    START_DATE_REQUIRED: (category) => `Start date is required for ${category}`,
  },
};

// Form Placeholders
export const PLACEHOLDERS = {
  ASSET_NAME: 'e.g., HDFC Mutual Fund',
  INVESTED_AMOUNT: '100000',
  CURRENT_VALUE: '120000',
  INTEREST_RATE: '7.5',
  NOTES: 'Additional notes about this asset...',
  AUTO_CALCULATED: 'Auto-calculated based on interest rate',
  AUTO_CALCULATED_FD: 'Auto-calculated based on interest rate',
};

// Form Labels
export const LABELS = {
  ASSET_NAME: 'Asset Name',
  CATEGORY: 'Category',
  INVESTED_AMOUNT: 'Invested Amount (₹)',
  CURRENT_VALUE: 'Current Value (₹)',
  CURRENT_VALUE_AUTO: 'Current Value (₹) - Auto-calculated',
  INTEREST_RATE: 'Interest Rate (% per annum)',
  START_DATE: 'Start Date',
  MATURITY_DATE: 'Maturity Date (Optional)',
  NOTES: 'Notes (Optional)',
  PRINCIPAL: 'Principal Amount (₹)',
  OUTSTANDING: 'Outstanding Amount (₹)',
  EMI: 'EMI (₹)',
  TYPE: 'Type',
};

// Component Sizes
export const COMPONENT_SIZES = {
  MODAL: {
    SMALL: 'sm',
    MEDIUM: 'md',
    LARGE: 'lg',
  },
};

// Time Periods
export const TIME_PERIODS = {
  SIX_MONTHS: '6M',
  ONE_YEAR: '1Y',
  ALL_TIME: 'All',
};

// Status Indicators
export const STATUS = {
  ON_TRACK: 'on_track',
  BEHIND: 'behind',
  AT_RISK: 'at_risk',
};

// Status Colors
export const STATUS_COLORS = {
  [STATUS.ON_TRACK]: '#10b981', // green-500
  [STATUS.BEHIND]: '#f59e0b', // yellow-500
  [STATUS.AT_RISK]: '#ef4444', // red-500
};

// Status Icons
export const STATUS_ICONS = {
  [STATUS.ON_TRACK]: '✅',
  [STATUS.BEHIND]: '⚠️',
  [STATUS.AT_RISK]: '🚨',
};

// Asset Categories with Interest Rate Support
export const INTEREST_BEARING_CATEGORIES = [
  ASSET_CATEGORIES.FD,
  ASSET_CATEGORIES.LENDING,
];

// Default Values
export const DEFAULTS = {
  INTEREST_RATE: 7.5,
  BUTTON_VARIANT: BUTTON_VARIANTS.PRIMARY,
  BUTTON_SIZE: BUTTON_SIZES.MEDIUM,
  MODAL_SIZE: COMPONENT_SIZES.MODAL.MEDIUM,
  GOAL_PRIORITY: GOAL_PRIORITIES.MEDIUM,
  GOAL_CATEGORY: GOAL_CATEGORIES.OTHER,
};

// Error Messages
export const ERROR_MESSAGES = {
  MODAL_CONTEXT: 'useModal must be used within a ModalProvider',
  WEALTH_CONTEXT: 'useWealth must be used within a WealthProvider',
  GOALS_CONTEXT: 'useGoals must be used within a GoalsProvider',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  ASSET_ADDED: 'Asset added successfully',
  ASSET_UPDATED: 'Asset updated successfully',
  ASSET_DELETED: 'Asset deleted successfully',
  LIABILITY_ADDED: 'Liability added successfully',
  LIABILITY_UPDATED: 'Liability updated successfully',
  LIABILITY_DELETED: 'Liability deleted successfully',
  GOAL_ADDED: 'Goal added successfully',
  GOAL_UPDATED: 'Goal updated successfully',
  GOAL_DELETED: 'Goal deleted successfully',
};

// API Endpoints (for future use)
export const API_ENDPOINTS = {
  ASSETS: '/api/assets',
  LIABILITIES: '/api/liabilities',
  GOALS: '/api/goals',
  SNAPSHOTS: '/api/snapshots',
  BUDGET: '/api/budget',
};

// Chart Types
export const CHART_TYPES = {
  LINE: 'line',
  BAR: 'bar',
  PIE: 'pie',
  AREA: 'area',
};

// Chart Data Keys
export const CHART_DATA_KEYS = {
  ASSETS: 'assets',
  LIABILITIES: 'liabilities',
  NET_WORTH: 'netWorth',
  DATE: 'date',
  VALUE: 'value',
  CATEGORY: 'category',
  PERCENTAGE: 'percentage',
};

// Responsive Breakpoints
export const BREAKPOINTS = {
  MOBILE: '640px',
  TABLET: '768px',
  DESKTOP: '1024px',
  LARGE: '1280px',
};

// Animation Durations
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Debounce Delays
export const DEBOUNCE_DELAYS = {
  SEARCH: 300,
  AUTO_SAVE: 1000,
  CALCULATION: 500,
};
