import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Modal from '../../components/common/Modal';

// Mock the X icon component
vi.mock('lucide-react', () => ({
  X: () => <div data-testid="close-icon">X</div>
}));

describe('Modal Component', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    title: 'Test Modal'
  };

  it('renders when open', () => {
    render(
      <Modal {...defaultProps}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Modal {...defaultProps} isOpen={false}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <Modal {...defaultProps} onClose={onClose}>
        <div>Modal content</div>
      </Modal>
    );
    
    fireEvent.click(screen.getByTestId('close-icon'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when backdrop is clicked', () => {
    const onClose = vi.fn();
    render(
      <Modal {...defaultProps} onClose={onClose}>
        <div>Modal content</div>
      </Modal>
    );
    
    const backdrop = screen.getByRole('button', { hidden: true });
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders with different sizes', () => {
    const { rerender } = render(
      <Modal {...defaultProps} size="sm">
        <div>Small modal</div>
      </Modal>
    );
    expect(screen.getByText('Small modal')).toBeInTheDocument();

    rerender(
      <Modal {...defaultProps} size="lg">
        <div>Large modal</div>
      </Modal>
    );
    expect(screen.getByText('Large modal')).toBeInTheDocument();
  });

  it('handles escape key', () => {
    const onClose = vi.fn();
    render(
      <Modal {...defaultProps} onClose={onClose}>
        <div>Modal content</div>
      </Modal>
    );
    
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
