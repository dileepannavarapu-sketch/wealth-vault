import { useState, useEffect } from 'react';

/**
 * Custom hook for managing localStorage with React state
 * @param {string} key - localStorage key
 * @param {*} initialValue - Initial value if key doesn't exist
 * @returns {Array} [value, setValue] tuple
 */
export const useLocalStorage = (key, initialValue) => {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Custom hook for managing assets in localStorage
 */
export const useAssets = () => {
  const [assets, setAssets] = useLocalStorage('wealth-tracker-assets', []);

  const addAsset = (asset) => {
    const newAsset = {
      ...asset,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setAssets((prev) => [...prev, newAsset]);
    return newAsset;
  };

  const updateAsset = (id, updates) => {
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === id
          ? { ...asset, ...updates, updatedAt: new Date().toISOString() }
          : asset
      )
    );
  };

  const deleteAsset = (id) => {
    setAssets((prev) => prev.filter((asset) => asset.id !== id));
  };

  const getAsset = (id) => {
    return assets.find((asset) => asset.id === id);
  };

  return {
    assets,
    addAsset,
    updateAsset,
    deleteAsset,
    getAsset,
  };
};

/**
 * Custom hook for managing liabilities in localStorage
 */
export const useLiabilities = () => {
  const [liabilities, setLiabilities] = useLocalStorage(
    'wealth-tracker-liabilities',
    []
  );

  const addLiability = (liability) => {
    const newLiability = {
      ...liability,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setLiabilities((prev) => [...prev, newLiability]);
    return newLiability;
  };

  const updateLiability = (id, updates) => {
    setLiabilities((prev) =>
      prev.map((liability) =>
        liability.id === id
          ? { ...liability, ...updates, updatedAt: new Date().toISOString() }
          : liability
      )
    );
  };

  const deleteLiability = (id) => {
    setLiabilities((prev) => prev.filter((liability) => liability.id !== id));
  };

  const getLiability = (id) => {
    return liabilities.find((liability) => liability.id === id);
  };

  return {
    liabilities,
    addLiability,
    updateLiability,
    deleteLiability,
    getLiability,
  };
};
