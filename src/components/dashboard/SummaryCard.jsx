import React from 'react';
import { TrendingUp, TrendingDown, RotateCcw } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';

const SummaryCard = ({ title, value, type = 'assets' }) => {
  const getCardStyles = () => {
    switch (type) {
      case 'assets':
        return 'bg-gradient-to-r from-primary-500 to-primary-600';
      case 'liabilities':
        return 'bg-gradient-to-r from-danger-500 to-danger-600';
      case 'networth':
        return 'bg-gradient-to-r from-info-500 to-info-600';
      default:
        return 'bg-gradient-to-r from-dark-600 to-dark-700';
    }
  };
  
  const getInlineStyles = () => {
    switch (type) {
      case 'assets':
        return { background: 'linear-gradient(to right, #10b981, #059669)' };
      case 'liabilities':
        return { background: 'linear-gradient(to right, #ef4444, #dc2626)' };
      case 'networth':
        return { background: 'linear-gradient(to right, #3b82f6, #2563eb)' };
      default:
        return { background: 'linear-gradient(to right, #475569, #334155)' };
    }
  };
  
  const getIcon = () => {
    switch (type) {
      case 'assets':
        return <TrendingUp className="w-6 h-6 text-white" />;
      case 'liabilities':
        return <TrendingDown className="w-6 h-6 text-white" />;
      case 'networth':
        return <RotateCcw className="w-6 h-6 text-white" />;
      default:
        return null;
    }
  };
  
  const getValueColor = () => {
    if (type === 'networth') {
      return value >= 0 ? 'text-white' : 'text-danger-200';
    }
    return 'text-white';
  };
  
  return (
    <div 
      className={`dashboard-card ${getCardStyles()}`}
      style={getInlineStyles()}
    >
      <div>
        <p className="card-title">{title}</p>
        <p className={`card-value ${getValueColor()}`}>
          {formatCurrency(value)}
        </p>
      </div>
      <div className="card-icon">
        {getIcon()}
      </div>
    </div>
  );
};

export default SummaryCard;
