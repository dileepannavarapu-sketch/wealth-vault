import React from 'react';
import WealthTrendChart from './WealthTrendChart';
import CategoryPerformanceChart from './CategoryPerformanceChart';
import MonthlyInsights from './MonthlyInsights';

const AnalyticsView = ({ assets, liabilities }) => {
  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1 className="analytics-title">Wealth Analytics</h1>
        <p className="analytics-subtitle">Track your financial progress over time</p>
      </div>

      <div className="analytics-grid">
        {/* Monthly Insights Cards */}
        <div className="insights-section">
          <MonthlyInsights assets={assets} liabilities={liabilities} />
        </div>

        {/* Wealth Trend Chart */}
        <div className="chart-section">
          <WealthTrendChart assets={assets} liabilities={liabilities} />
        </div>

        {/* Category Performance Chart */}
        <div className="chart-section">
          <CategoryPerformanceChart assets={assets} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;

