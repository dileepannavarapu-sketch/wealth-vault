import React from 'react';
import { useOpenModal } from '../../stores/modalStore';
import AssetTable from './AssetTable';

const AssetsView = ({ assets, onAddAsset, onUpdateAsset, onDeleteAsset }) => {
  const openModal = useOpenModal();
  
  const handleEditAsset = (asset) => {
    openModal('asset', asset);
  };
  
  const handleDeleteAsset = (assetId) => {
    if (window.confirm('Are you sure you want to delete this asset?')) {
      onDeleteAsset(assetId);
    }
  };
  
  return (
    <AssetTable
      assets={assets}
      onEdit={handleEditAsset}
      onDelete={handleDeleteAsset}
    />
  );
};

export default AssetsView;
