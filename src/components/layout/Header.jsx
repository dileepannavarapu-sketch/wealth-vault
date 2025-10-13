import React from 'react';
import { DollarSign, Plus } from 'lucide-react';
import Button from '../common/Button';

const Header = ({ activeTab, onTabChange, onAddAsset, onAddDebt }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'assets', label: 'Assets' },
    { id: 'liabilities', label: 'Liabilities' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'goals', label: 'Goals' }
  ];
  
  return (
    <header className="header">
      <div className="header-content">
        {/* Logo and Title */}
        <div className="logo">
          <div className="logo-icon">
            <DollarSign size={24} />
          </div>
          <h1 className="logo-text">WealthTracker</h1>
        </div>
        
        {/* Action Buttons */}
        <div className="header-actions">
          <Button
            variant="primary"
            onClick={onAddAsset}
            className="flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add Asset</span>
          </Button>
          <Button
            variant="danger"
            onClick={onAddDebt}
            className="flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add Debt</span>
          </Button>
        </div>
      </div>
      
      {/* Navigation Tabs */}
      <div className="nav-container">
        <nav className="nav-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
