export const calculateReturnPercentage = (invested, currentValue) => {
  if (invested === 0) return 0;
  return ((currentValue - invested) / invested) * 100;
};

export const calculateTotalAssets = (assets) => {
  return assets.reduce((total, asset) => total + (asset.currentValue || 0), 0);
};

export const calculateTotalLiabilities = (liabilities) => {
  return liabilities.reduce(
    (total, liability) => total + (liability.outstanding || 0),
    0
  );
};

export const calculateNetWorth = (totalAssets, totalLiabilities) => {
  return totalAssets - totalLiabilities;
};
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

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPercentage = (percentage) => {
  return `${percentage.toFixed(2)}%`;
};
