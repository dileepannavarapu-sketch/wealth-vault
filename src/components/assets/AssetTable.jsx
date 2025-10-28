import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import { formatCurrency, formatPercentage, calculateReturnPercentage } from '../../utils/calculations';
import { getDynamicCurrentValue } from '../../utils/dynamicCalculations';

const AssetTable = ({ assets, onEdit, onDelete }) => {
  if (!assets || assets.length === 0) {
    return (
      <div className="table-container">
        <h3 className="table-title">All Assets</h3>
        <p className="text-gray-400">No assets found. Add your first asset to get started.</p>
      </div>
    );
  }
  
  return (
    <div className="table-container">
      <h3 className="table-title">All Assets</h3>
      
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Invested</th>
              <th>Current Value</th>
              <th>Returns</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => {

              const displayCurrentValue = getDynamicCurrentValue(asset);
              
              const returnPercentage = calculateReturnPercentage(asset.invested, displayCurrentValue);
              const isPositive = returnPercentage >= 0;
              
              return (
                <tr key={asset.id}>
                  <td className="text-white font-medium">{asset.name}</td>
                  <td>{asset.category}</td>
                  <td className="numeric-white">{formatCurrency(asset.invested)}</td>
                  <td className="numeric-white">{formatCurrency(displayCurrentValue)}</td>
                  <td className={`font-medium ${isPositive ? 'numeric-primary' : 'numeric-danger'}`}>
                    {formatPercentage(returnPercentage)}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="action-btn action-btn-edit"
                        onClick={() => onEdit(asset)}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="action-btn action-btn-delete"
                        onClick={() => onDelete(asset.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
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

export default AssetTable;
