import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateAsset } from '../../utils/validators';
import { ASSET_CATEGORIES } from '../../utils/validators';

const AssetModal = ({ isOpen, onClose, onSave, asset = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    invested: '',
    currentValue: '',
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
        notes: asset.notes || ''
      });
    } else {
      setFormData({
        name: '',
        category: '',
        invested: '',
        currentValue: '',
        notes: ''
      });
    }
    setErrors({});
  }, [asset, isOpen]);
  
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
      invested: parseFloat(formData.invested) || 0,
      currentValue: parseFloat(formData.currentValue) || 0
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
            {ASSET_CATEGORIES.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="form-error">{errors.category}</p>
          )}
        </div>
        
        <Input
          label="Invested Amount (₹)"
          name="invested"
          type="number"
          value={formData.invested}
          onChange={handleChange}
          error={errors.invested}
          placeholder="100000"
          min="0"
          step="0.01"
          required
        />
        
        <Input
          label="Current Value (₹)"
          name="currentValue"
          type="number"
          value={formData.currentValue}
          onChange={handleChange}
          error={errors.currentValue}
          placeholder="120000"
          min="0"
          step="0.01"
          required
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
