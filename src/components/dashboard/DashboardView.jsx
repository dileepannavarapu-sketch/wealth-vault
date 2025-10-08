import React from 'react';
import SummaryCard from './SummaryCard';
import AssetAllocationChart from './AssetAllocationChart';
import RecentAssets from './RecentAssets';

const DashboardView = ({ totalAssets, totalLiabilities, netWorth, assetAllocation, assets }) => {
  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <SummaryCard
          title="Total Assets"
          value={totalAssets}
          type="assets"
        />
        <SummaryCard
          title="Total Liabilities"
          value={totalLiabilities}
          type="liabilities"
        />
        <SummaryCard
          title="Net Worth"
          value={netWorth}
          type="networth"
        />
      </div>

      {/* Asset Allocation and Recent Assets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Asset Allocation Chart */}
        <AssetAllocationChart assetAllocation={assetAllocation} />
        
        {/* Recent Assets */}
        <RecentAssets assets={assets} />
      </div>
    </div>
  );
};

export default DashboardView;
