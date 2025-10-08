import React from 'react';
import { formatPercentage } from '../../utils/calculations';

const AssetAllocationChart = ({ assetAllocation }) => {
  if (!assetAllocation || assetAllocation.length === 0) {
    return (
      <div className="allocation-section">
        <h3 className="allocation-title">Asset Allocation</h3>
        <p className="text-gray-400">No assets to display</p>
      </div>
    );
  }
  
  return (
    <div className="allocation-section">
      <h3 className="allocation-title">Asset Allocation</h3>
      <div>
        {assetAllocation.map((item, index) => (
          <div key={item.category} className="allocation-item">
            <div className="allocation-header">
              <span className="allocation-category">{item.category}</span>
              <span className="allocation-value">
                ₹{item.value.toLocaleString()} ({formatPercentage(item.percentage)})
              </span>
            </div>
            <div className="allocation-bar">
              <div
                className="allocation-fill"
                style={{ width: `${Math.min(item.percentage, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetAllocationChart;
