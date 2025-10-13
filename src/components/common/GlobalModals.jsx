import React from 'react';
import { useModal } from '../../context/ModalContext';
import { useWealth } from '../../context/WealthContext';
import { useGoals } from '../../hooks/useGoals';
import AssetModal from '../assets/AssetModal';
import LiabilityModal from '../liabilities/LiabilityModal';
import GoalModal from '../goals/GoalModal';

const GlobalModals = () => {
  const { activeModal, modalData, closeModal } = useModal();
  const { addAsset, updateAsset, addLiability, updateLiability } = useWealth();
  const { addGoal, updateGoal } = useGoals();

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

  const handleSaveGoal = (goalData) => {
    if (modalData) {
      updateGoal(modalData.id, goalData);
    } else {
      addGoal(goalData);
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
      
      {activeModal === 'goal' && (
        <GoalModal
          isOpen={true}
          onClose={closeModal}
          onSave={handleSaveGoal}
          goal={modalData}
        />
      )}
    </>
  );
};

export default GlobalModals;
