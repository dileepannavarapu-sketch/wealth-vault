import { getFDCurrentValue } from './fdCalculations.js';
import { ASSET_CATEGORIES } from '../constants/index.js';

/**
 * Calculate dynamic current value for an asset
 * For FD and Lending assets, this recalculates based on current date
 * @param {Object} asset - Asset object
 * @returns {number} Dynamic current value
 */
export const getDynamicCurrentValue = (asset) => {
  if (
    asset.category === ASSET_CATEGORIES.FD ||
    asset.category === ASSET_CATEGORIES.LENDING
  ) {
    const dynamicValue = getFDCurrentValue(asset);
    return dynamicValue > 0 ? dynamicValue : asset.currentValue || 0;
  }
  return asset.currentValue || 0;
};

/**
 * Calculate total assets with dynamic FD calculations
 * @param {Array} assets - Array of asset objects
 * @returns {number} Total assets value with dynamic calculations
 */
export const calculateDynamicTotalAssets = (assets) => {
  return assets.reduce((total, asset) => {
    return total + getDynamicCurrentValue(asset);
  }, 0);
};
