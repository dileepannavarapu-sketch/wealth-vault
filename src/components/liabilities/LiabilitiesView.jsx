import React from 'react';
import { useOpenModal } from '../../stores/modalStore';
import LiabilityTable from './LiabilityTable';

const LiabilitiesView = ({ liabilities, onAddLiability, onUpdateLiability, onDeleteLiability }) => {
  const openModal = useOpenModal();
  
  const handleEditLiability = (liability) => {
    openModal('liability', liability);
  };
  
  const handleDeleteLiability = (liabilityId) => {
    if (window.confirm('Are you sure you want to delete this liability?')) {
      onDeleteLiability(liabilityId);
    }
  };
  
  return (
    <LiabilityTable
      liabilities={liabilities}
      onEdit={handleEditLiability}
      onDelete={handleDeleteLiability}
    />
  );
};

export default LiabilitiesView;
