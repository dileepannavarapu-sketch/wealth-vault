import React, { useState } from 'react';
import { WealthProvider, useWealth } from './context/WealthContext';
import { ModalProvider, useModal } from './context/ModalContext';
import Layout from './components/layout/Layout';
import DashboardView from './components/dashboard/DashboardView';
import AssetsView from './components/assets/AssetsView';
import LiabilitiesView from './components/liabilities/LiabilitiesView';
import AnalyticsView from './components/analytics/AnalyticsView';
import GoalsView from './components/goals/GoalsView';
import GlobalModals from './components/common/GlobalModals';

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { openModal } = useModal();
  
  const {
    assets,
    liabilities,
    addAsset,
    updateAsset,
    deleteAsset,
    addLiability,
    updateLiability,
    deleteLiability,
    totalAssets,
    totalLiabilities,
    netWorth,
    assetAllocation
  } = useWealth();
  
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
  return (
    <WealthProvider>
      <ModalProvider>
        <AppContent />
      </ModalProvider>
    </WealthProvider>
  );
};

export default App;