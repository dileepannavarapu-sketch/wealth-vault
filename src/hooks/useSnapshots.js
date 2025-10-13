import { useState, useEffect } from 'react';
import {
  calculateTotalAssets,
  calculateTotalLiabilities,
} from '../utils/calculations';

const SNAPSHOTS_KEY = 'wealth-tracker-snapshots';

export const useSnapshots = () => {
  const [snapshots, setSnapshots] = useState([]);

  useEffect(() => {
    const savedSnapshots = localStorage.getItem(SNAPSHOTS_KEY);
    if (savedSnapshots) {
      try {
        setSnapshots(JSON.parse(savedSnapshots));
      } catch (error) {
        console.error('Error loading snapshots:', error);
        setSnapshots([]);
      }
    }
  }, []);

  const saveSnapshot = (assets, liabilities) => {
    const totalAssets = calculateTotalAssets(assets);
    const totalLiabilities = calculateTotalLiabilities(liabilities);
    const netWorth = totalAssets - totalLiabilities;

    // Calculate category breakdown
    const assetsByCategory = {};
    const liabilitiesByType = {};

    assets.forEach((asset) => {
      const category = asset.category;
      assetsByCategory[category] =
        (assetsByCategory[category] || 0) + (asset.currentValue || 0);
    });

    liabilities.forEach((liability) => {
      const type = liability.type;
      liabilitiesByType[type] =
        (liabilitiesByType[type] || 0) + (liability.outstanding || 0);
    });

    const newSnapshot = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      totalAssets,
      totalLiabilities,
      netWorth,
      assetsByCategory,
      liabilitiesByType,
    };

    const updatedSnapshots = [...snapshots, newSnapshot];
    setSnapshots(updatedSnapshots);
    localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(updatedSnapshots));
  };

  const deleteSnapshot = (snapshotId) => {
    const updatedSnapshots = snapshots.filter(
      (snapshot) => snapshot.id !== snapshotId
    );
    setSnapshots(updatedSnapshots);
    localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(updatedSnapshots));
  };

  const clearSnapshots = () => {
    setSnapshots([]);
    localStorage.removeItem(SNAPSHOTS_KEY);
  };

  return {
    snapshots,
    saveSnapshot,
    deleteSnapshot,
    clearSnapshots,
  };
};

