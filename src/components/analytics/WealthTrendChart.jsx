import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSnapshots } from '../../hooks/useSnapshots';

const WealthTrendChart = ({ assets, liabilities }) => {
  const [timeFilter, setTimeFilter] = useState('6M');
  const { snapshots } = useSnapshots();

  const chartData = useMemo(() => {
    if (!snapshots || !snapshots.length) return [];

    const now = new Date();
    const filterDate = new Date();
    
    switch (timeFilter) {
      case '6M':
        filterDate.setMonth(now.getMonth() - 6);
        break;
      case '1Y':
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      case 'All':
        filterDate.setFullYear(now.getFullYear() - 5);
        break;
      default:
        filterDate.setMonth(now.getMonth() - 6);
    }

    return snapshots
      .filter(snapshot => new Date(snapshot.date) >= filterDate)
      .map(snapshot => ({
        date: new Date(snapshot.date).toLocaleDateString('en-US', { 
          month: 'short', 
          year: '2-digit' 
        }),
        assets: snapshot.totalAssets,
        liabilities: snapshot.totalLiabilities,
        netWorth: snapshot.netWorth
      }));
  }, [snapshots, timeFilter]);

  const formatCurrency = (value) => {
    if (value >= 100000) {
      return `₹${(value / 100000).toFixed(1)}L`;
    }
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tooltip-item" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3 className="chart-title">Wealth Over Time</h3>
        <div className="chart-filters">
          {['6M', '1Y', 'All'].map(filter => (
            <button
              key={filter}
              className={`filter-btn ${timeFilter === filter ? 'active' : ''}`}
              onClick={() => setTimeFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-container">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af"
              fontSize={12}
            />
            <YAxis 
              stroke="#9ca3af"
              fontSize={12}
              tickFormatter={formatCurrency}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="assets" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              name="Total Assets"
            />
            <Line 
              type="monotone" 
              dataKey="liabilities" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              name="Total Liabilities"
            />
            <Line 
              type="monotone" 
              dataKey="netWorth" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              name="Net Worth"
            />
          </LineChart>
        </ResponsiveContainer>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-lg font-semibold mb-2">No Historical Data</h3>
            <p className="text-center max-w-md">
              Add some assets and liabilities, then create snapshots to see your wealth trends over time.
            </p>
          </div>
        )}
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
          <span>Total Assets</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
          <span>Total Liabilities</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: '#3b82f6' }}></div>
          <span>Net Worth</span>
        </div>
      </div>
    </div>
  );
};

export default WealthTrendChart;

