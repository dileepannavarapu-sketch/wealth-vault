import React, { useMemo } from 'react';
import { calculateMonthlyInsights } from '../../utils/trendCalculations';

const MonthlyInsights = ({ assets, liabilities }) => {
  const insights = useMemo(() => {
    return calculateMonthlyInsights(assets, liabilities);
  }, [assets, liabilities]);

  const formatCurrency = (value) => {
    if (!value || isNaN(value)) {
      return '₹0';
    }
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  const formatPercentage = (value) => {
    if (!value && value !== 0 || isNaN(value)) {
      return '0.0%';
    }
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}%`;
  };

  const getInsightIcon = (type) => {
    switch (type) {
      case 'growth':
        return '📈';
      case 'best':
        return '🏆';
      case 'change':
        return '💰';
      default:
        return '📊';
    }
  };

  const getInsightColor = (value, type) => {
    if (type === 'best') return 'text-green-400';
    if (type === 'growth' && value >= 0) return 'text-green-400';
    if (type === 'growth' && value < 0) return 'text-red-400';
    if (type === 'change' && value >= 0) return 'text-green-400';
    if (type === 'change' && value < 0) return 'text-red-400';
    return 'text-gray-400';
  };

  return (
    <div className="insights-grid">
      <div className="insight-card">
        <div className="insight-header">
          <span className="insight-icon">{getInsightIcon('change')}</span>
          <h4 className="insight-title">This Month</h4>
        </div>
        <div className="insight-content">
          <div className={`insight-value ${getInsightColor(insights.monthlyChange || 0, 'change')}`}>
            {formatCurrency(insights.monthlyChange || 0)}
          </div>
          <div className="insight-label">Net Change</div>
        </div>
      </div>

      <div className="insight-card">
        <div className="insight-header">
          <span className="insight-icon">{getInsightIcon('growth')}</span>
          <h4 className="insight-title">Monthly Growth</h4>
        </div>
        <div className="insight-content">
          <div className={`insight-value ${getInsightColor(insights.monthlyGrowth || 0, 'growth')}`}>
            {formatPercentage(insights.monthlyGrowth || 0)}
          </div>
          <div className="insight-label">vs Last Month</div>
        </div>
      </div>

      <div className="insight-card">
        <div className="insight-header">
          <span className="insight-icon">{getInsightIcon('best')}</span>
          <h4 className="insight-title">Best Performer</h4>
        </div>
        <div className="insight-content">
          <div className={`insight-value ${getInsightColor(insights.bestPerformer?.return || 0, 'best')}`}>
            {insights.bestPerformer?.category || 'N/A'}
          </div>
          <div className="insight-label">
            {formatPercentage(insights.bestPerformer?.return || 0)}
          </div>
        </div>
      </div>

      <div className="insight-card">
        <div className="insight-header">
          <span className="insight-icon">📊</span>
          <h4 className="insight-title">Total Assets</h4>
        </div>
        <div className="insight-content">
          <div className="insight-value text-blue-400">
            {formatCurrency(insights.totalAssets || 0)}
          </div>
          <div className="insight-label">Current Value</div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyInsights;

