import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ModalProvider, useModal } from '../../context/ModalContext';

// Test component that uses the modal context
const TestComponent = () => {
  const { activeModal, modalData, openModal, closeModal } = useModal();
  
  return (
    <div>
      <div data-testid="active-modal">{activeModal}</div>
      <div data-testid="modal-data">{JSON.stringify(modalData)}</div>
      <button onClick={() => openModal('asset', { id: '1' })}>Open Asset Modal</button>
      <button onClick={() => openModal('liability', { id: '2' })}>Open Liability Modal</button>
      <button onClick={closeModal}>Close Modal</button>
    </div>
  );
};

describe('ModalContext', () => {
  it('provides modal context to children', () => {
    render(
      <ModalProvider>
        <TestComponent />
      </ModalProvider>
    );
    
    expect(screen.getByTestId('active-modal')).toHaveTextContent('');
    expect(screen.getByTestId('modal-data')).toHaveTextContent('null');
  });

  it('opens asset modal with data', () => {
    render(
      <ModalProvider>
        <TestComponent />
      </ModalProvider>
    );
    
    fireEvent.click(screen.getByText('Open Asset Modal'));
    
    expect(screen.getByTestId('active-modal')).toHaveTextContent('asset');
    expect(screen.getByTestId('modal-data')).toHaveTextContent('{"id":"1"}');
  });

  it('opens liability modal with data', () => {
    render(
      <ModalProvider>
        <TestComponent />
      </ModalProvider>
    );
    
    fireEvent.click(screen.getByText('Open Liability Modal'));
    
    expect(screen.getByTestId('active-modal')).toHaveTextContent('liability');
    expect(screen.getByTestId('modal-data')).toHaveTextContent('{"id":"2"}');
  });

  it('closes modal', () => {
    render(
      <ModalProvider>
        <TestComponent />
      </ModalProvider>
    );
    
    // Open modal first
    fireEvent.click(screen.getByText('Open Asset Modal'));
    expect(screen.getByTestId('active-modal')).toHaveTextContent('asset');
    
    // Close modal
    fireEvent.click(screen.getByText('Close Modal'));
    expect(screen.getByTestId('active-modal')).toHaveTextContent('');
    expect(screen.getByTestId('modal-data')).toHaveTextContent('null');
  });

  it('opens modal without data', () => {
    const TestComponentNoData = () => {
      const { activeModal, modalData, openModal, closeModal } = useModal();
      
      return (
        <div>
          <div data-testid="active-modal">{activeModal}</div>
          <div data-testid="modal-data">{JSON.stringify(modalData)}</div>
          <button onClick={() => openModal('asset')}>Open Asset Modal No Data</button>
          <button onClick={closeModal}>Close Modal</button>
        </div>
      );
    };
    
    render(
      <ModalProvider>
        <TestComponentNoData />
      </ModalProvider>
    );
    
    fireEvent.click(screen.getByText('Open Asset Modal No Data'));
    
    expect(screen.getByTestId('active-modal')).toHaveTextContent('asset');
    expect(screen.getByTestId('modal-data')).toHaveTextContent('null');
  });

  it('throws error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useModal must be used within a ModalProvider');
    
    consoleSpy.mockRestore();
  });
});
