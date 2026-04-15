import React, { useState } from 'react';
import './AddCustomerForm.css';

const AddCustomerForm = ({ onAddSuccess, isLoading }) => {
  const generateOrderId = () => `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    orderStatus: 'PENDING',
    orderId: generateOrderId(),
    orderDate: new Date().toISOString().split('T')[0] // today's date
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    
    // Call the parent's handler
    await onAddSuccess(formData);
    
    // Reset form after success
    setFormData({
      name: '',
      email: '',
      phone: '',
      orderStatus: 'PENDING',
      orderId: generateOrderId(),
      orderDate: new Date().toISOString().split('T')[0]
    });
  };

  const isFormValid = formData.name && formData.email && formData.phone;

  return (
    <div className="add-customer-card">
      <h2>Add New Customer</h2>
      <form onSubmit={handleSubmit} className="add-customer-form">
        <div className="form-group">
          <label>Name <span className="required">*</span></label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="John Doe"
            required 
            disabled={isLoading}
          />
        </div>
        <div className="form-group">
          <label>Email <span className="required">*</span></label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="john@example.com"
            required 
            disabled={isLoading}
          />
        </div>
        <div className="form-group">
          <label>Phone <span className="required">*</span></label>
          <input 
            type="text" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            placeholder="555-0198"
            required 
            disabled={isLoading}
          />
        </div>
        <div className="form-group">
          <label>Order ID</label>
          <input 
            type="text" 
            name="orderId" 
            value={formData.orderId} 
            onChange={handleChange} 
            placeholder="ORD-1002"
            disabled={true}
          />
        </div>
        <div className="form-group">
          <label>Order Date</label>
          <input 
            type="date" 
            name="orderDate" 
            value={formData.orderDate} 
            onChange={handleChange} 
            disabled={isLoading}
          />
        </div>
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn-primary"
            disabled={!isFormValid || isLoading}
          >
            {isLoading ? 'Adding...' : 'Add Customer'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCustomerForm;
