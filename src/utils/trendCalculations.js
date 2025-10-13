import {
  calculateTotalAssets,
  calculateTotalLiabilities,
} from './calculations';

/**
 * Calculate category-wise returns for assets
 * @param {Array} assets - Array of asset objects
 * @returns {Object} Category returns with total value, count, and return percentage
 */
export const calculateCategoryReturns = (assets) => {
  if (!assets.length) {
    return {};
  }

  const categoryData = {};

  assets.forEach((asset) => {
    const category = asset.category;
    if (!categoryData[category]) {
      categoryData[category] = {
        totalInvested: 0,
        totalCurrent: 0,
        count: 0,
      };
    }

    categoryData[category].totalInvested += asset.invested || 0;
    categoryData[category].totalCurrent += asset.currentValue || 0;
    categoryData[category].count += 1;
  });

  // Calculate return percentage for each category
  Object.keys(categoryData).forEach((category) => {
    const data = categoryData[category];
    const returnAmount = data.totalCurrent - data.totalInvested;
    data.returnPercentage =
      data.totalInvested > 0 ? (returnAmount / data.totalInvested) * 100 : 0;
    data.totalValue = data.totalCurrent;
  });

  return categoryData;
};

/**
 * Calculate monthly insights including growth, best performer, etc.
 * @param {Array} assets - Array of asset objects
 * @param {Array} liabilities - Array of liability objects
 * @returns {Object} Monthly insights data
 */
export const calculateMonthlyInsights = (assets, liabilities) => {
  const totalAssets = calculateTotalAssets(assets);
  const totalLiabilities = calculateTotalLiabilities(liabilities);
  const netWorth = totalAssets - totalLiabilities;

  // Calculate category returns
  const categoryReturns = calculateCategoryReturns(assets);

  // Find best performer
  const bestPerformer = Object.entries(categoryReturns).reduce(
    (best, [category, data]) => {
      return data.returnPercentage > best.returnPercentage
        ? { category, ...data }
        : best;
    },
    { category: 'N/A', returnPercentage: 0 }
  );

  // Calculate monthly growth (simplified - would need historical data for accurate calculation)
  const monthlyGrowth = 0; // Placeholder - would need previous month's data
  const monthlyChange = 0; // Placeholder - would need previous month's data

  return {
    totalAssets,
    totalLiabilities,
    netWorth,
    monthlyGrowth,
    monthlyChange,
    bestPerformer,
  };
};

/**
 * Calculate wealth trend over time
 * @param {Array} snapshots - Array of historical snapshots
 * @param {string} timeFilter - Time filter ('6M', '1Y', 'All')
 * @returns {Array} Filtered and formatted chart data
 */
export const calculateWealthTrend = (snapshots, timeFilter = '6M') => {
  if (!snapshots.length) return [];

  const now = new Date();
  const filterDate = new Date();

  switch (timeFilter) {
    case '6M':
      filterDate.setMonth(now.getMonth() - 6);
      break;
    case '1Y':
      filterDate.setFullYear(now.getFullYear() - 1);
      break;
    case 'All':
      filterDate.setFullYear(now.getFullYear() - 5);
      break;
    default:
      filterDate.setMonth(now.getMonth() - 6);
  }

  return snapshots
    .filter((snapshot) => new Date(snapshot.date) >= filterDate)
    .map((snapshot) => ({
      date: new Date(snapshot.date).toLocaleDateString('en-US', {
        month: 'short',
        year: '2-digit',
      }),
      assets: snapshot.totalAssets,
      liabilities: snapshot.totalLiabilities,
      netWorth: snapshot.netWorth,
    }));
};

/**
 * Calculate portfolio diversification metrics
 * @param {Array} assets - Array of asset objects
 * @returns {Object} Diversification metrics
 */
export const calculateDiversification = (assets) => {
  if (!assets.length)
    return { categories: 0, concentration: 0, categoryBreakdown: {} };

  const totalValue = calculateTotalAssets(assets);
  const categoryValues = {};

  assets.forEach((asset) => {
    const category = asset.category;
    categoryValues[category] =
      (categoryValues[category] || 0) + (asset.currentValue || 0);
  });

  const categories = Object.keys(categoryValues).length;

  // Calculate concentration (largest category percentage)
  const maxCategoryValue = Math.max(...Object.values(categoryValues));
  const concentration =
    totalValue > 0 ? (maxCategoryValue / totalValue) * 100 : 0;

  return {
    categories,
    concentration,
    categoryBreakdown: categoryValues,
  };
};
