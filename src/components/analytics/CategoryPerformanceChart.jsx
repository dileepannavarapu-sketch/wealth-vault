
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calculateCategoryReturns } from '../../utils/trendCalculations';

const CategoryPerformanceChart = ({ assets }) => {
  const chartData = useMemo(() => {
    if (!assets || !assets.length) {
      return [];
    }

    const categoryReturns = calculateCategoryReturns(assets);
    
    const result = Object.entries(categoryReturns)
      .map(([category, data]) => ({
        category,
        return: Math.max(-100, Math.min(1000, data.returnPercentage)), // Cap between -100% and 1000%
        amount: data.totalValue,
        count: data.count
      }))
      .sort((a, b) => b.return - a.return);
    
    return result;
  }, [assets]);

  const formatCurrency = (value) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}%`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-item">
            Return: {formatPercentage(data.return)}
          </p>
          <p className="tooltip-item">
            Value: {formatCurrency(data.amount)}
          </p>
          <p className="tooltip-item">
            Assets: {data.count}
          </p>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (value) => {
    if (value >= 0) return '#10b981';
    return '#ef4444';
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3 className="chart-title">Returns by Category</h3>
        <p className="chart-subtitle">Performance across asset categories</p>
      </div>

      <div className="chart-container">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="category"
              stroke="#9ca3af"
              fontSize={12}
            />
            <YAxis 
              stroke="#9ca3af"
              fontSize={12}
              tickFormatter={formatPercentage}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="return" 
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <div className="text-6xl mb-4">📈</div>
            <h3 className="text-lg font-semibold mb-2">No Assets Available</h3>
            <p className="text-center max-w-md">
              Add some assets to see category performance and returns analysis.
            </p>
          </div>
        )}
      </div>

      {chartData.length > 0 && (
        <div className="chart-summary">
          <div className="summary-item">
            <span className="summary-label">Best Performer:</span>
            <span className="summary-value">
              {chartData[0].category} ({formatPercentage(chartData[0].return)})
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Worst Performer:</span>
            <span className="summary-value">
              {chartData[chartData.length - 1].category} ({formatPercentage(chartData[chartData.length - 1].return)})
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPerformanceChart;
