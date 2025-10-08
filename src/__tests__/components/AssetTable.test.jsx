import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AssetTable from '../../components/assets/AssetTable';

// Mock the lucide-react icons
vi.mock('lucide-react', () => ({
  Edit: () => <div data-testid="edit-icon">✏️</div>,
  Trash2: () => <div data-testid="trash-icon">🗑️</div>
}));

describe('AssetTable Component', () => {
  const mockAssets = [
    {
      id: '1',
      name: 'HDFC Mutual Fund',
      category: 'Mutual Funds',
      invested: 100000,
      currentValue: 120000
    },
    {
      id: '2',
      name: 'Gold ETF',
      category: 'Gold',
      invested: 50000,
      currentValue: 45000
    }
  ];

  const defaultProps = {
    assets: mockAssets,
    onEdit: vi.fn(),
    onDelete: vi.fn()
  };

  it('renders table with assets', () => {
    render(<AssetTable {...defaultProps} />);
    
    expect(screen.getByText('All Assets')).toBeInTheDocument();
    expect(screen.getByText('HDFC Mutual Fund')).toBeInTheDocument();
    expect(screen.getByText('Gold ETF')).toBeInTheDocument();
  });

  it('displays correct asset information', () => {
    render(<AssetTable {...defaultProps} />);
    
    expect(screen.getByText('Mutual Funds')).toBeInTheDocument();
    expect(screen.getByText('Gold')).toBeInTheDocument();
    expect(screen.getByText('₹1,00,000')).toBeInTheDocument();
    expect(screen.getByText('₹1,20,000')).toBeInTheDocument();
  });

  it('calculates and displays returns correctly', () => {
    render(<AssetTable {...defaultProps} />);
    
    // Positive return (20%)
    expect(screen.getByText('20.00%')).toBeInTheDocument();
    // Negative return (-10%)
    expect(screen.getByText('-10.00%')).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', () => {
    const onEdit = vi.fn();
    render(<AssetTable {...defaultProps} onEdit={onEdit} />);
    
    const editButtons = screen.getAllByTestId('edit-icon');
    fireEvent.click(editButtons[0]);
    
    expect(onEdit).toHaveBeenCalledWith(mockAssets[0]);
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = vi.fn();
    
    render(<AssetTable {...defaultProps} onDelete={onDelete} />);
    
    const deleteButtons = screen.getAllByTestId('trash-icon');
    fireEvent.click(deleteButtons[0]);
    
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('renders empty state when no assets', () => {
    render(<AssetTable {...defaultProps} assets={[]} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });

  it('renders empty state when assets is null', () => {
    render(<AssetTable {...defaultProps} assets={null} />);
    
    expect(screen.getByText('No assets found. Add your first asset to get started.')).toBeInTheDocument();
  });
});
