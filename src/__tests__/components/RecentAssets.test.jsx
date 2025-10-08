import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import RecentAssets from '../../components/dashboard/RecentAssets';

// Mock the lucide-react icons
vi.mock('lucide-react', () => ({
  TrendingUp: () => <div data-testid="trending-up">↗</div>,
  TrendingDown: () => <div data-testid="trending-down">↘</div>,
  RotateCcw: () => <div data-testid="rotate-ccw">↻</div>
}));

describe('RecentAssets Component', () => {
  const mockAssets = [
    {
      id: '1',
      name: 'HDFC Mutual Fund',
      category: 'Mutual Funds',
      invested: 100000,
      currentValue: 120000,
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'Gold ETF',
      category: 'Gold',
      invested: 50000,
      currentValue: 45000,
      createdAt: '2024-01-14T10:00:00Z'
    },
    {
      id: '3',
      name: 'Stock Portfolio',
      category: 'Stocks',
      invested: 200000,
      currentValue: 250000,
      createdAt: '2024-01-13T10:00:00Z'
    }
  ];

  it('renders with assets', () => {
    render(<RecentAssets assets={mockAssets} />);
    
    expect(screen.getByText('Recent Assets')).toBeInTheDocument();
    expect(screen.getByText('HDFC Mutual Fund')).toBeInTheDocument();
    expect(screen.getByText('Gold ETF')).toBeInTheDocument();
    expect(screen.getByText('Stock Portfolio')).toBeInTheDocument();
  });

  it('displays correct asset information', () => {
    render(<RecentAssets assets={mockAssets} />);
    
    expect(screen.getByText('Mutual Funds')).toBeInTheDocument();
    expect(screen.getByText('Gold')).toBeInTheDocument();
    expect(screen.getByText('Stocks')).toBeInTheDocument();
    expect(screen.getByText('₹1,20,000')).toBeInTheDocument();
    expect(screen.getByText('₹45,000')).toBeInTheDocument();
    expect(screen.getByText('₹2,50,000')).toBeInTheDocument();
  });

  it('calculates and displays returns correctly', () => {
    render(<RecentAssets assets={mockAssets} />);
    
    // Positive return (20%)
    expect(screen.getByText('20.00%')).toBeInTheDocument();
    // Negative return (-10%)
    expect(screen.getByText('-10.00%')).toBeInTheDocument();
    // Positive return (25%)
    expect(screen.getByText('25.00%')).toBeInTheDocument();
  });

  it('applies correct colors for returns', () => {
    render(<RecentAssets assets={mockAssets} />);
    
    // Check for positive return (green)
    const positiveReturn = screen.getByText('20.00%');
    expect(positiveReturn).toHaveClass('numeric-primary');
    
    // Check for negative return (red)
    const negativeReturn = screen.getByText('-10.00%');
    expect(negativeReturn).toHaveClass('numeric-danger');
  });

  it('limits to 5 most recent assets', () => {
    const manyAssets = Array.from({ length: 10 }, (_, i) => ({
      id: `${i + 1}`,
      name: `Asset ${i + 1}`,
      category: 'Test',
      invested: 10000,
      currentValue: 12000,
      createdAt: `2024-01-${String(15 - i).padStart(2, '0')}T10:00:00Z`
    }));
    
    render(<RecentAssets assets={manyAssets} />);
    
    // Should only show 5 assets
    const assetRows = screen.getAllByRole('row');
    // Header row + 5 asset rows = 6 total rows
    expect(assetRows).toHaveLength(6);
  });

  it('renders empty state when no assets', () => {
    render(<RecentAssets assets={[]} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });

  it('renders empty state when assets is null', () => {
    render(<RecentAssets assets={null} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });
});
