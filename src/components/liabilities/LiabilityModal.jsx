import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateLiability } from '../../utils/validators';
import { LIABILITY_TYPES_ARRAY } from '../../utils/validators';

const LiabilityModal = ({ isOpen, onClose, onSave, liability = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    principal: '',
    outstanding: '',
    interestRate: '',
    emi: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  
  useEffect(() => {
    if (liability) {
      setFormData({
        name: liability.name || '',
        type: liability.type || '',
        principal: liability.principal || '',
        outstanding: liability.outstanding || '',
        interestRate: liability.interestRate || '',
        emi: liability.emi || '',
        notes: liability.notes || ''
      });
    } else {
      setFormData({
        name: '',
        type: '',
        principal: '',
        outstanding: '',
        interestRate: '',
        emi: '',
        notes: ''
      });
    }
    setErrors({});
  }, [liability, isOpen]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const dataToValidate = {
      ...formData,
      principal: parseFloat(formData.principal) || 0,
      outstanding: parseFloat(formData.outstanding) || 0,
      interestRate: parseFloat(formData.interestRate) || 0,
      emi: parseFloat(formData.emi) || 0
    };
    
    const validation = validateLiability(dataToValidate);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    
    onSave(dataToValidate);
    onClose();
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={liability ? 'Edit Liability' : 'Add Liability'}
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Liability Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g., Personal Loan - HDFC"
          required
        />
        
        <div className="form-group">
          <label className="form-label">
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select Type</option>
            {LIABILITY_TYPES_ARRAY.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.type && (
            <p className="form-error">{errors.type}</p>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Principal Amount (₹)"
            name="principal"
            type="number"
            value={formData.principal}
            onChange={handleChange}
            error={errors.principal}
            placeholder="500000"
            min="0"
            step="0.01"
            required
          />
          
          <Input
            label="Outstanding Amount (₹)"
            name="outstanding"
            type="number"
            value={formData.outstanding}
            onChange={handleChange}
            error={errors.outstanding}
            placeholder="23456"
            min="0"
            step="0.01"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Interest Rate (%)"
            name="interestRate"
            type="number"
            value={formData.interestRate}
            onChange={handleChange}
            error={errors.interestRate}
            placeholder="10.8"
            min="0"
            step="0.01"
          />
          
          <Input
            label="EMI (₹)"
            name="emi"
            type="number"
            value={formData.emi}
            onChange={handleChange}
            error={errors.emi}
            placeholder="32668"
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">
            Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Additional notes about this liability..."
          />
        </div>
        
        <div className="form-actions">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
          >
            {liability ? 'Update Liability' : 'Add Liability'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default LiabilityModal;
