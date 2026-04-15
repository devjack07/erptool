import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import './AddCustomerForm.css'; // Reusing some CSS for form structure

const CustomerModal = ({ isOpen, onClose, onSave, customer, mode, isLoading }) => {
  const generateOrderId = () => `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    orderStatus: 'PENDING',
    orderId: generateOrderId(),
    orderDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (customer && (mode === 'edit' || mode === 'view')) {
      setFormData({
        ...customer,
        orderDate: customer.orderDate ? new Date(customer.orderDate).toISOString().split('T')[0] : ''
      });
    } else if (mode === 'add') {
      setFormData({
        name: '',
        email: '',
        phone: '',
        orderStatus: 'PENDING',
        orderId: generateOrderId(),
        orderDate: new Date().toISOString().split('T')[0]
      });
    }
  }, [customer, mode, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const isView = mode === 'view';
  const title = mode === 'add' ? 'Add Customer' : mode === 'edit' ? 'Edit Customer' : 'View Customer';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="add-customer-form">
        <div className="form-group">
          <label htmlFor="customerName">Name <span className="required">*</span></label>
          <input 
            id="customerName"
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="John Doe"
            required 
            disabled={isLoading || isView}
          />
        </div>
        <div className="form-group">
          <label htmlFor="customerEmail">Email <span className="required">*</span></label>
          <input 
            id="customerEmail"
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="john@example.com"
            required 
            disabled={isLoading || isView}
          />
        </div>
        <div className="form-group">
          <label htmlFor="customerPhone">Phone <span className="required">*</span></label>
          <input 
            id="customerPhone"
            type="text" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            placeholder="555-0198"
            required 
            disabled={isLoading || isView}
          />
        </div>
        <div className="form-group">
          <label htmlFor="customerOrderId">Order ID</label>
          <input 
            id="customerOrderId"
            type="text" 
            name="orderId" 
            value={formData.orderId} 
            onChange={handleChange} 
            placeholder="ORD-1002"
            disabled={true} 
          />
        </div>
        <div className="form-group">
          <label htmlFor="customerOrderDate">Order Date</label>
          <input 
            id="customerOrderDate"
            type="date" 
            name="orderDate" 
            value={formData.orderDate} 
            onChange={handleChange} 
            disabled={isLoading || isView}
          />
        </div>
        {!isView && (
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-primary"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default CustomerModal;
