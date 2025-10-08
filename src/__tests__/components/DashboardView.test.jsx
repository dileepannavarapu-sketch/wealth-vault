import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import DashboardView from '../../components/dashboard/DashboardView';

describe('DashboardView Component', () => {
  const defaultProps = {
    totalAssets: 100000,
    totalLiabilities: 50000,
    netWorth: 50000,
    assetAllocation: [
      { category: 'Stocks', value: 60000, percentage: 60 },
      { category: 'Gold', value: 40000, percentage: 40 }
    ],
    assets: [
      {
        id: '1',
        name: 'Test Asset',
        category: 'Stocks',
        invested: 10000,
        currentValue: 12000,
        createdAt: '2024-01-15T10:00:00Z'
      }
    ]
  };

  it('renders summary cards', () => {
    render(<DashboardView {...defaultProps} />);
    
    expect(screen.getByText('Total Assets')).toBeInTheDocument();
    expect(screen.getByText('Total Liabilities')).toBeInTheDocument();
    expect(screen.getByText('Net Worth')).toBeInTheDocument();
  });

  it('renders asset allocation section', () => {
    render(<DashboardView {...defaultProps} />);
    
    expect(screen.getByText('Asset Allocation')).toBeInTheDocument();
  });

  it('renders recent assets section', () => {
    render(<DashboardView {...defaultProps} />);
    
    expect(screen.getByText('Recent Assets')).toBeInTheDocument();
  });

  it('displays correct summary values', () => {
    render(<DashboardView {...defaultProps} />);
    
    expect(screen.getByText('₹1,00,000')).toBeInTheDocument(); // Total Assets
    expect(screen.getAllByText('₹50,000')).toHaveLength(2); // Total Liabilities and Net Worth
  });

  it('handles empty assets array', () => {
    render(<DashboardView {...defaultProps} assets={[]} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });

  it('handles null assets', () => {
    render(<DashboardView {...defaultProps} assets={null} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });
});
