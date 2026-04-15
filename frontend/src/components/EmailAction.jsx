import React, { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

const EmailAction = ({ 
  selectedCount, 
  onSendEmail, 
  isLoading 
}) => {
  const [status, setStatus] = useState('SHIPPED');

  const handleSend = useCallback(() => {
    if (selectedCount === 0) {
      toast.error('Please select at least one customer.');
      return;
    }
    onSendEmail(status);
  }, [selectedCount, onSendEmail, status]);

  return (
    <div className="email-actions">
      <div className="status-selector">
        <label htmlFor="emailStatus">Update Status To: </label>
        <select 
          id="emailStatus" 
          value={status} 
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="SHIPPED">SHIPPED</option>
          <option value="ON_THE_WAY">ON_THE_WAY</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>
      </div>
      <button 
        className="send-email-btn"
        onClick={handleSend}
        disabled={isLoading || selectedCount === 0}
      >
        {isLoading ? 'Sending...' : `Send Email (${selectedCount} selected)`}
      </button>
    </div>
  );
};

export default React.memo(EmailAction);
