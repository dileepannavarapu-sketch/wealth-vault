import React from 'react';
import Header from './Header';

const Layout = ({ 
  activeTab, 
  onTabChange, 
  onAddAsset, 
  onAddDebt, 
  children 
}) => {
  return (
    <div className="min-h-screen bg-dark-900">
      <Header 
        activeTab={activeTab}
        onTabChange={onTabChange}
        onAddAsset={onAddAsset}
        onAddDebt={onAddDebt}
      />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
