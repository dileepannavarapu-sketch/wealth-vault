import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WealthProvider, useWealth } from '../../context/WealthContext';

// Mock the localStorage hooks
vi.mock('../../hooks/useLocalStorage', () => ({
  useAssets: () => ({
    assets: [
      { id: '1', name: 'Test Asset', category: 'Stocks', invested: 10000, currentValue: 12000 }
    ],
    addAsset: vi.fn(),
    updateAsset: vi.fn(),
    deleteAsset: vi.fn(),
    getAsset: vi.fn()
  }),
  useLiabilities: () => ({
    liabilities: [
      { id: '1', name: 'Test Loan', type: 'Personal Loan', principal: 50000, outstanding: 30000 }
    ],
    addLiability: vi.fn(),
    updateLiability: vi.fn(),
    deleteLiability: vi.fn(),
    getLiability: vi.fn()
  })
}));

// Test component that uses the context
const TestComponent = () => {
  const { totalAssets, totalLiabilities, netWorth, assetAllocation } = useWealth();
  
  return (
    <div>
      <div data-testid="total-assets">{totalAssets}</div>
      <div data-testid="total-liabilities">{totalLiabilities}</div>
      <div data-testid="net-worth">{netWorth}</div>
      <div data-testid="asset-allocation">{JSON.stringify(assetAllocation)}</div>
    </div>
  );
};

describe('WealthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('provides wealth context to children', () => {
    render(
      <WealthProvider>
        <TestComponent />
      </WealthProvider>
    );
    
    expect(screen.getByTestId('total-assets')).toBeInTheDocument();
    expect(screen.getByTestId('total-liabilities')).toBeInTheDocument();
    expect(screen.getByTestId('net-worth')).toBeInTheDocument();
    expect(screen.getByTestId('asset-allocation')).toBeInTheDocument();
  });

  it('calculates total assets correctly', () => {
    render(
      <WealthProvider>
        <TestComponent />
      </WealthProvider>
    );
    
    expect(screen.getByTestId('total-assets')).toHaveTextContent('12000');
  });

  it('calculates total liabilities correctly', () => {
    render(
      <WealthProvider>
        <TestComponent />
      </WealthProvider>
    );
    
    expect(screen.getByTestId('total-liabilities')).toHaveTextContent('30000');
  });

  it('calculates net worth correctly', () => {
    render(
      <WealthProvider>
        <TestComponent />
      </WealthProvider>
    );
    
    // Net worth = 12000 - 30000 = -18000
    expect(screen.getByTestId('net-worth')).toHaveTextContent('-18000');
  });

  it('calculates asset allocation correctly', () => {
    render(
      <WealthProvider>
        <TestComponent />
      </WealthProvider>
    );
    
    const allocation = JSON.parse(screen.getByTestId('asset-allocation').textContent);
    expect(allocation).toHaveLength(1);
    expect(allocation[0]).toMatchObject({
      category: 'Stocks',
      value: 12000,
      percentage: 100
    });
  });

  it('throws error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useWealth must be used within a WealthProvider');
    
    consoleSpy.mockRestore();
  });
});
