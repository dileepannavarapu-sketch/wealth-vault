import React from 'react';
import { useModal } from '../../context/ModalContext';
import AssetTable from './AssetTable';

const AssetsView = ({ assets, onAddAsset, onUpdateAsset, onDeleteAsset }) => {
  const { openModal } = useModal();
  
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
