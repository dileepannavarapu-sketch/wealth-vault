import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateAsset, ASSET_CATEGORIES_ARRAY } from '../../utils/validators';
import { getFDCurrentValue } from '../../utils/fdCalculations';
import { ASSET_CATEGORIES } from '../../constants';

const AssetModal = ({ isOpen, onClose, onSave, asset = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    invested: '',
    currentValue: '',
    interestRate: '',
    startDate: '',
    maturityDate: '',
    tenureYears: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  
  useEffect(() => {
    if (asset) {
      setFormData({
        name: asset.name || '',
        category: asset.category || '',
        invested: asset.invested || '',
        currentValue: asset.currentValue || '',
        interestRate: asset.interestRate || '',
        startDate: asset.startDate || '',
        maturityDate: asset.maturityDate || '',
        tenureYears: asset.tenureYears || '',
        notes: asset.notes || ''
      });
    } else {
      setFormData({
        name: '',
        category: '',
        invested: '',
        currentValue: '',
        interestRate: '',
        startDate: '',
        maturityDate: '',
        tenureYears: '',
        notes: ''
      });
    }
    setErrors({});
  }, [asset, isOpen]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = {
      ...formData,
      [name]: value
    };
    
    setFormData(newFormData);
    if (name === 'invested' || name === 'interestRate' || name === 'startDate') {
      if ((newFormData.category === ASSET_CATEGORIES.FD || newFormData.category === ASSET_CATEGORIES.LENDING) && 
          newFormData.invested && 
          newFormData.interestRate && 
          newFormData.startDate) {
        const asset = {
          category: newFormData.category,
          principal: parseFloat(newFormData.invested) || 0,
          interestRate: parseFloat(newFormData.interestRate) || 0,
          startDate: newFormData.startDate
        };
        
        const calculatedValue = getFDCurrentValue(asset);
        if (calculatedValue > 0) {
          setFormData(prev => ({
            ...prev,
            currentValue: calculatedValue.toFixed(2)
          }));
        }
      }
    }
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
      invested: parseFloat(formData.invested) || 0,
      currentValue: parseFloat(formData.currentValue) || 0,
      interestRate: parseFloat(formData.interestRate) || 0,
      tenureYears: parseFloat(formData.tenureYears) || 0
    };
    
    const validation = validateAsset(dataToValidate);
    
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
      title={asset ? 'Edit Asset' : 'Add Asset'}
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Asset Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g., HDFC Mutual Fund"
          required
        />
        
        <div className="form-group">
          <label className="form-label">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select Category</option>
            {ASSET_CATEGORIES_ARRAY.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="form-error">{errors.category}</p>
          )}
        </div>

        {/* FD and Lending-specific fields */}
        {(formData.category === ASSET_CATEGORIES.FD || formData.category === ASSET_CATEGORIES.LENDING) && (
          <>
            <div className="form-group">
              <label className="form-label">
                Interest Rate (% per annum)
              </label>
              <input
                type="number"
                name="interestRate"
                value={formData.interestRate}
                onChange={handleChange}
                className="form-input"
                placeholder={formData.category === ASSET_CATEGORIES.LENDING ? "12.0" : "7.5"}
                min="0"
                max={formData.category === ASSET_CATEGORIES.LENDING ? "50" : "20"}
                step="0.01"
                title={formData.category === ASSET_CATEGORIES.LENDING ? 
                  "Interest rate must be between 0% and 50%" : 
                  "Interest rate must be between 0% and 20%"}
                required
              />
              {errors.interestRate && (
                <p className="form-error">{errors.interestRate}</p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="form-input"
                max={new Date().toISOString().split('T')[0]}
                title="Start date cannot be in the future"
                required
              />
              {errors.startDate && (
                <p className="form-error">{errors.startDate}</p>
              )}
            </div>

            {/* FD-specific: Maturity Date */}
            {formData.category === ASSET_CATEGORIES.FD && (
              <div className="form-group">
                <label className="form-label">
                  Maturity Date (Optional)
                </label>
                <input
                  type="date"
                  name="maturityDate"
                  value={formData.maturityDate}
                  onChange={handleChange}
                  className="form-input"
                  min={formData.startDate}
                  title="Maturity date must be after start date"
                />
                {errors.maturityDate && (
                  <p className="form-error">{errors.maturityDate}</p>
                )}
              </div>
            )}

            {/* Lending-specific: Tenure in Years */}
            {formData.category === ASSET_CATEGORIES.LENDING && (
              <div className="form-group">
                <label className="form-label">
                  Tenure (Years)
                </label>
                <input
                  type="number"
                  name="tenureYears"
                  value={formData.tenureYears}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="2"
                  min="0.1"
                  step="0.1"
                  title="Tenure must be at least 0.1 years"
                  required
                />
                {errors.tenureYears && (
                  <p className="form-error">{errors.tenureYears}</p>
                )}
              </div>
            )}
          </>
        )}
        
        <Input
          label="Invested Amount (₹)"
          name="invested"
          type="number"
          value={formData.invested}
          onChange={handleChange}
          error={errors.invested}
          placeholder="100000"
          min="1"
          step="0.01"
          title="Invested amount must be at least ₹1"
          required
        />
        
        <Input
          label={(formData.category === 'FD' || formData.category === 'Lending') ? "Current Value (₹) - Auto-calculated" : "Current Value (₹)"}
          name="currentValue"
          type="number"
          value={formData.currentValue}
          onChange={handleChange}
          error={errors.currentValue}
          placeholder={(formData.category === 'FD' || formData.category === 'Lending') ? "Auto-calculated based on interest rate" : "120000"}
          min="0"
          step="0.01"
          title="Current value must be at least ₹0"
          required
          disabled={(formData.category === 'FD' || formData.category === 'Lending') && formData.interestRate && formData.startDate}
        />
        
        <div className="form-group">
          <label className="form-label">
            Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-textarea"
            placeholder="Additional notes about this asset..."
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
            {asset ? 'Update Asset' : 'Add Asset'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AssetModal;
