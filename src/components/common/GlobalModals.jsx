import React from 'react';
import { useModal } from '../../context/ModalContext';
import { useWealth } from '../../context/WealthContext';
import AssetModal from '../assets/AssetModal';
import LiabilityModal from '../liabilities/LiabilityModal';

const GlobalModals = () => {
  const { activeModal, modalData, closeModal } = useModal();
  const { addAsset, updateAsset, addLiability, updateLiability } = useWealth();

  const handleSaveAsset = (assetData) => {
    if (modalData) {
      updateAsset(modalData.id, assetData);
    } else {
      addAsset(assetData);
    }
    closeModal();
  };

  const handleSaveLiability = (liabilityData) => {
    if (modalData) {
      updateLiability(modalData.id, liabilityData);
    } else {
      addLiability(liabilityData);
    }
    closeModal();
  };

  return (
    <>
      {activeModal === 'asset' && (
        <AssetModal
          isOpen={true}
          onClose={closeModal}
          onSave={handleSaveAsset}
          asset={modalData}
        />
      )}
      
      {activeModal === 'liability' && (
        <LiabilityModal
          isOpen={true}
          onClose={closeModal}
          onSave={handleSaveLiability}
          liability={modalData}
        />
      )}
    </>
  );
};

export default GlobalModals;
