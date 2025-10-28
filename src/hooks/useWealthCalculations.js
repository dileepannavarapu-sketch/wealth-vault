import { useMemo } from 'react';
import { useAssets, useLiabilities } from '../stores/wealthStore';
import {
  calculateTotalAssets,
  calculateTotalLiabilities,
  calculateNetWorth,
  calculateAssetAllocation,
} from '../utils/calculations';

export const useWealthCalculations = () => {
  const assets = useAssets();
  const liabilities = useLiabilities();
  const totalAssets = useMemo(() => {
    return calculateTotalAssets(assets);
  }, [assets]);

  const totalLiabilities = useMemo(() => {
    return calculateTotalLiabilities(liabilities);
  }, [liabilities]);

  const netWorth = useMemo(() => {
    return calculateNetWorth(totalAssets, totalLiabilities);
  }, [totalAssets, totalLiabilities]);

  const assetAllocation = useMemo(() => {
    return calculateAssetAllocation(assets);
  }, [assets]);

  return {
    totalAssets,
    totalLiabilities,
    netWorth,
    assetAllocation,
  };
};
