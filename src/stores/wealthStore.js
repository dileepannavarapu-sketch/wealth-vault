import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { devtools } from 'zustand/middleware';

export const useWealthStore = create(
  devtools(
    persist(
      (set, get) => ({
        assets: [],
        liabilities: [],
        addAsset: (asset) => {
          const newAsset = {
            ...asset,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set((state) => ({
            assets: [...state.assets, newAsset],
          }));
        },

        updateAsset: (id, updatedAsset) => {
          set((state) => ({
            assets: state.assets.map((asset) =>
              asset.id === id
                ? {
                    ...asset,
                    ...updatedAsset,
                    updatedAt: new Date().toISOString(),
                  }
                : asset
            ),
          }));
        },

        deleteAsset: (id) => {
          set((state) => ({
            assets: state.assets.filter((asset) => asset.id !== id),
          }));
        },

        addLiability: (liability) => {
          const newLiability = {
            ...liability,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set((state) => ({
            liabilities: [...state.liabilities, newLiability],
          }));
        },

        updateLiability: (id, updatedLiability) => {
          set((state) => ({
            liabilities: state.liabilities.map((liability) =>
              liability.id === id
                ? {
                    ...liability,
                    ...updatedLiability,
                    updatedAt: new Date().toISOString(),
                  }
                : liability
            ),
          }));
        },

        deleteLiability: (id) => {
          set((state) => ({
            liabilities: state.liabilities.filter(
              (liability) => liability.id !== id
            ),
          }));
        },
      }),
      {
        name: 'wealth-vault-storage',
        partialize: (state) => ({
          assets: state.assets,
          liabilities: state.liabilities,
        }),
      }
    ),
    { name: 'wealth-store' }
  )
);

export const useAssets = () => useWealthStore((state) => state.assets);

export const useLiabilities = () =>
  useWealthStore((state) => state.liabilities);

export const useAddAsset = () => useWealthStore((state) => state.addAsset);
export const useUpdateAsset = () =>
  useWealthStore((state) => state.updateAsset);
export const useDeleteAsset = () =>
  useWealthStore((state) => state.deleteAsset);

export const useAddLiability = () =>
  useWealthStore((state) => state.addLiability);
export const useUpdateLiability = () =>
  useWealthStore((state) => state.updateLiability);
export const useDeleteLiability = () =>
  useWealthStore((state) => state.deleteLiability);
