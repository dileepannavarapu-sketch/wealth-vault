import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import { formatCurrency } from '../../utils/calculations';

const LiabilityTable = ({ liabilities, onEdit, onDelete }) => {
  if (!liabilities || liabilities.length === 0) {
    return (
      <div className="table-container">
        <h3 className="table-title">All Liabilities</h3>
        <p className="text-gray-400">No liabilities found. Add your first liability to get started.</p>
      </div>
    );
  }
  
  return (
    <div className="table-container">
      <h3 className="table-title">All Liabilities</h3>
      
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Principal</th>
              <th>Outstanding</th>
              <th>Interest Rate</th>
              <th>EMI</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {liabilities.map((liability) => (
              <tr key={liability.id}>
                <td className="text-white font-medium">{liability.name}</td>
                <td>{liability.type}</td>
                <td className="numeric-white">{formatCurrency(liability.principal)}</td>
                <td className="numeric-danger">{formatCurrency(liability.outstanding)}</td>
                <td className="numeric-white">
                  {liability.interestRate ? `${liability.interestRate}%` : '-'}
                </td>
                <td className="numeric-white">
                  {liability.emi ? formatCurrency(liability.emi) : '-'}
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="action-btn action-btn-edit"
                      onClick={() => onEdit(liability)}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="action-btn action-btn-delete"
                      onClick={() => onDelete(liability.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiabilityTable;
