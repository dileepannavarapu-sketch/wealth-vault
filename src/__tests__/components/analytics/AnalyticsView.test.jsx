import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AnalyticsView from '../../../components/analytics/AnalyticsView';

// Mock the child components
vi.mock('../../../components/analytics/WealthTrendChart', () => ({
  default: ({ assets, liabilities }) => (
    <div data-testid="wealth-trend-chart">
      Wealth Trend Chart - Assets: {assets.length}, Liabilities: {liabilities.length}
    </div>
  )
}));

vi.mock('../../../components/analytics/CategoryPerformanceChart', () => ({
  default: ({ assets }) => (
    <div data-testid="category-performance-chart">
      Category Performance Chart - Assets: {assets.length}
    </div>
  )
}));

vi.mock('../../../components/analytics/MonthlyInsights', () => ({
  default: ({ assets, liabilities }) => (
    <div data-testid="monthly-insights">
      Monthly Insights - Assets: {assets.length}, Liabilities: {liabilities.length}
    </div>
  )
}));

describe('AnalyticsView', () => {
  const mockAssets = [
    { id: '1', name: 'Asset 1', currentValue: 100000 },
    { id: '2', name: 'Asset 2', currentValue: 200000 }
  ];

  const mockLiabilities = [
    { id: '1', name: 'Liability 1', outstanding: 50000 },
    { id: '2', name: 'Liability 2', outstanding: 75000 }
  ];

  it('renders analytics header with title and subtitle', () => {
    render(<AnalyticsView assets={mockAssets} liabilities={mockLiabilities} />);
    
    expect(screen.getByText('Wealth Analytics')).toBeInTheDocument();
    expect(screen.getByText('Track your financial progress over time')).toBeInTheDocument();
  });

  it('renders all analytics components', () => {
    render(<AnalyticsView assets={mockAssets} liabilities={mockLiabilities} />);
    
    expect(screen.getByTestId('wealth-trend-chart')).toBeInTheDocument();
    expect(screen.getByTestId('category-performance-chart')).toBeInTheDocument();
    expect(screen.getByTestId('monthly-insights')).toBeInTheDocument();
  });

  it('passes correct props to child components', () => {
    render(<AnalyticsView assets={mockAssets} liabilities={mockLiabilities} />);
    
    expect(screen.getByText('Wealth Trend Chart - Assets: 2, Liabilities: 2')).toBeInTheDocument();
    expect(screen.getByText('Category Performance Chart - Assets: 2')).toBeInTheDocument();
    expect(screen.getByText('Monthly Insights - Assets: 2, Liabilities: 2')).toBeInTheDocument();
  });

  it('handles empty assets and liabilities arrays', () => {
    render(<AnalyticsView assets={[]} liabilities={[]} />);
    
    expect(screen.getByText('Wealth Trend Chart - Assets: 0, Liabilities: 0')).toBeInTheDocument();
    expect(screen.getByText('Category Performance Chart - Assets: 0')).toBeInTheDocument();
    expect(screen.getByText('Monthly Insights - Assets: 0, Liabilities: 0')).toBeInTheDocument();
  });

  it('applies correct CSS classes', () => {
    const { container } = render(<AnalyticsView assets={mockAssets} liabilities={mockLiabilities} />);
    
    expect(container.querySelector('.analytics-container')).toBeInTheDocument();
    expect(container.querySelector('.analytics-header')).toBeInTheDocument();
    expect(container.querySelector('.analytics-grid')).toBeInTheDocument();
    expect(container.querySelector('.insights-section')).toBeInTheDocument();
    expect(container.querySelector('.chart-section')).toBeInTheDocument();
  });
});

