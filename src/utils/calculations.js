/**
 * Calculate the return percentage for an asset
 * @param {number} invested - Initial invested amount
 * @param {number} currentValue - Current value of the asset
 * @returns {number} Return percentage
 */
export const calculateReturnPercentage = (invested, currentValue) => {
  if (invested === 0) return 0;
  return ((currentValue - invested) / invested) * 100;
};

/**
 * Calculate total assets from an array of assets
 * @param {Array} assets - Array of asset objects
 * @returns {number} Total assets value
 */
export const calculateTotalAssets = (assets) => {
  return assets.reduce((total, asset) => total + (asset.currentValue || 0), 0);
};

/**
 * Calculate total liabilities from an array of liabilities
 * @param {Array} liabilities - Array of liability objects
 * @returns {number} Total liabilities value
 */
export const calculateTotalLiabilities = (liabilities) => {
  return liabilities.reduce(
    (total, liability) => total + (liability.outstanding || 0),
    0
  );
};

/**
 * Calculate net worth (assets - liabilities)
 * @param {number} totalAssets - Total assets value
 * @param {number} totalLiabilities - Total liabilities value
 * @returns {number} Net worth
 */
export const calculateNetWorth = (totalAssets, totalLiabilities) => {
  return totalAssets - totalLiabilities;
};

/**
 * Calculate asset allocation by category
 * @param {Array} assets - Array of asset objects
 * @returns {Array} Array of objects with category, value, and percentage
 */
export const calculateAssetAllocation = (assets) => {
  const totalAssets = calculateTotalAssets(assets);

  if (totalAssets === 0) return [];

  const categoryMap = {};

  assets.forEach((asset) => {
    const category = asset.category || 'Other';
    if (!categoryMap[category]) {
      categoryMap[category] = 0;
    }
    categoryMap[category] += asset.currentValue || 0;
  });

  return Object.entries(categoryMap).map(([category, value]) => ({
    category,
    value,
    percentage: (value / totalAssets) * 100,
  }));
};

/**
 * Format currency for display
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format percentage for display
 * @param {number} percentage - Percentage to format
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (percentage) => {
  return `${percentage.toFixed(2)}%`;
};
