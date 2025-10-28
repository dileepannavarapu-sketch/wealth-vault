import React from 'react';
import { useActiveModal, useModalData, useCloseModal } from '../../stores/modalStore';
import { useAddAsset, useUpdateAsset, useAddLiability, useUpdateLiability } from '../../stores/wealthStore';
import { useGoals } from '../../hooks/useGoals';
import AssetModal from '../assets/AssetModal';
import LiabilityModal from '../liabilities/LiabilityModal';
import GoalModal from '../goals/GoalModal';

const GlobalModals = () => {
  const activeModal = useActiveModal();
  const modalData = useModalData();
  const closeModal = useCloseModal();
  const addAsset = useAddAsset();
  const updateAsset = useUpdateAsset();
  const addLiability = useAddLiability();
  const updateLiability = useUpdateLiability();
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
