import React from 'react';
import { formatCurrency, formatPercentage, calculateReturnPercentage } from '../../utils/calculations';
import { getDynamicCurrentValue } from '../../utils/dynamicCalculations';

const RecentAssets = ({ assets }) => {
  if (!assets || assets.length === 0) {
    return (
      <div className="table-container">
        <h3 className="table-title">Recent Assets</h3>
        <p className="text-gray-400">No assets found. Add your first asset to get started.</p>
      </div>
    );
  }
  const recentAssets = [...assets]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="table-container">
      <h3 className="table-title">Recent Assets</h3>
      
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Current Value</th>
              <th>Returns</th>
            </tr>
          </thead>
          <tbody>
            {recentAssets.map((asset) => {

              const displayCurrentValue = getDynamicCurrentValue(asset);
              
              const returnPercentage = calculateReturnPercentage(asset.invested, displayCurrentValue);
              const isPositive = returnPercentage >= 0;
              
              return (
                <tr key={asset.id}>
                  <td className="text-white font-medium">{asset.name}</td>
                  <td>{asset.category || '-'}</td>
                  <td className="numeric-white">{formatCurrency(displayCurrentValue)}</td>
                  <td className={`font-medium ${isPositive ? 'numeric-primary' : 'numeric-danger'}`}>
                    {formatPercentage(returnPercentage)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentAssets;
