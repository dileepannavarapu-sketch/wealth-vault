import React, { createContext, useContext, useMemo } from 'react';
import { useAssets, useLiabilities } from '../hooks/useLocalStorage';
import { 
  calculateTotalAssets, 
  calculateTotalLiabilities, 
  calculateNetWorth, 
  calculateAssetAllocation 
} from '../utils/calculations';

const WealthContext = createContext();

export const useWealth = () => {
  const context = useContext(WealthContext);
  if (!context) {
    throw new Error('useWealth must be used within a WealthProvider');
  }
  return context;
};

export const WealthProvider = ({ children }) => {
  const assetsHook = useAssets();
  const liabilitiesHook = useLiabilities();
  
  // Calculate derived values
  const totalAssets = useMemo(() => 
    calculateTotalAssets(assetsHook.assets), 
    [assetsHook.assets]
  );
  
  const totalLiabilities = useMemo(() => 
    calculateTotalLiabilities(liabilitiesHook.liabilities), 
    [liabilitiesHook.liabilities]
  );
  
  const netWorth = useMemo(() => 
    calculateNetWorth(totalAssets, totalLiabilities), 
    [totalAssets, totalLiabilities]
  );
  
  const assetAllocation = useMemo(() => 
    calculateAssetAllocation(assetsHook.assets), 
    [assetsHook.assets]
  );
  
  const value = {
    // Assets
    assets: assetsHook.assets,
    addAsset: assetsHook.addAsset,
    updateAsset: assetsHook.updateAsset,
    deleteAsset: assetsHook.deleteAsset,
    getAsset: assetsHook.getAsset,
    
    // Liabilities
    liabilities: liabilitiesHook.liabilities,
    addLiability: liabilitiesHook.addLiability,
    updateLiability: liabilitiesHook.updateLiability,
    deleteLiability: liabilitiesHook.deleteLiability,
    getLiability: liabilitiesHook.getLiability,
    
    // Calculated values
    totalAssets,
    totalLiabilities,
    netWorth,
    assetAllocation
  };
  
  return (
    <WealthContext.Provider value={value}>
      {children}
    </WealthContext.Provider>
  );
};
