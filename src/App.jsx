import React, { useState } from 'react';
import { useAssets, useLiabilities, useAddAsset, useUpdateAsset, useDeleteAsset, useAddLiability, useUpdateLiability, useDeleteLiability } from './stores/wealthStore';
import { useOpenModal } from './stores/modalStore';
import { useWealthCalculations } from './hooks/useWealthCalculations';
import Layout from './components/layout/Layout';
import DashboardView from './components/dashboard/DashboardView';
import AssetsView from './components/assets/AssetsView';
import LiabilitiesView from './components/liabilities/LiabilitiesView';
import AnalyticsView from './components/analytics/AnalyticsView';
import GoalsView from './components/goals/GoalsView';
import GlobalModals from './components/common/GlobalModals';

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const openModal = useOpenModal();
  
  const assets = useAssets();
  const liabilities = useLiabilities();
  const addAsset = useAddAsset();
  const updateAsset = useUpdateAsset();
  const deleteAsset = useDeleteAsset();
  const addLiability = useAddLiability();
  const updateLiability = useUpdateLiability();
  const deleteLiability = useDeleteLiability();
  
  const { totalAssets, totalLiabilities, netWorth, assetAllocation } = useWealthCalculations();
  
  const handleAddAsset = () => {
    openModal('asset');
  };
  
  const handleAddLiability = () => {
    openModal('liability');
  };
  
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            totalAssets={totalAssets}
            totalLiabilities={totalLiabilities}
            netWorth={netWorth}
            assetAllocation={assetAllocation}
            assets={assets}
          />
        );
      case 'assets':
        return (
          <AssetsView
            assets={assets}
            onAddAsset={addAsset}
            onUpdateAsset={updateAsset}
            onDeleteAsset={deleteAsset}
          />
        );
      case 'liabilities':
        return (
          <LiabilitiesView
            liabilities={liabilities}
            onAddLiability={addLiability}
            onUpdateLiability={updateLiability}
            onDeleteLiability={deleteLiability}
          />
        );
      case 'analytics':
        return (
          <AnalyticsView
            assets={assets}
            liabilities={liabilities}
          />
        );
      case 'goals':
        return <GoalsView />;
      default:
        return null;
    }
  };
  
  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onAddAsset={handleAddAsset}
      onAddDebt={handleAddLiability}
    >
      {renderActiveView()}
      <GlobalModals />
    </Layout>
  );
};

const App = () => {
  return <AppContent />;
};

export default App;