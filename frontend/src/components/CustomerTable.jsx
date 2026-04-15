import React from 'react';
import { Eye, Pencil, Trash2, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

const CustomerTable = ({ 
  customers, 
  selectedIds, 
  onSelectToggle, 
  onSelectAll, 
  onSort, 
  sortConfig,
  onView,
  onEdit,
  onDelete,
  isLoading
}) => {
  // Functional icon helper for clean UI sorting
  // Added aria-hidden to decorative icons for accessibility
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className="sort-icon-neutral" aria-hidden="true" />;
    return sortConfig.direction === 'asc' 
      ? <ArrowUp size={14} className="sort-icon-active" aria-hidden="true" /> 
      : <ArrowDown size={14} className="sort-icon-active" aria-hidden="true" />;
  };

  // Keyboard accessibility handler for sorting
  const handleSortKey = (e, key) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSort(key);
    }
  };

  return (
    <div className="table-container">
      <table className="customer-table" aria-label="Customer data">
        <thead>
          <tr>
            <th style={{ width: '40px' }}>
              <input 
                type="checkbox" 
                onChange={(e) => onSelectAll(e.target.checked)}
                checked={customers.length > 0 && selectedIds.length === customers.length}
                aria-label="Select all"
              />
            </th>
            <th 
              className="sortable clickable-header" 
              onClick={() => onSort('name')}
              onKeyDown={(e) => handleSortKey(e, 'name')}
              role="button"
              tabIndex="0"
              aria-sort={sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
              aria-label="Sort by Name"
            >
              <div className="header-content">
                Name {renderSortIcon('name')}
              </div>
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th>Order ID</th>
            <th 
              className="sortable clickable-header" 
              onClick={() => onSort('orderDate')}
              onKeyDown={(e) => handleSortKey(e, 'orderDate')}
              role="button"
              tabIndex="0"
              aria-sort={sortConfig.key === 'orderDate' ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
              aria-label="Sort by Order Date"
            >
              <div className="header-content">
                Order Date {renderSortIcon('orderDate')}
              </div>
            </th>
            <th 
              className="sortable clickable-header" 
              onClick={() => onSort('orderStatus')}
              onKeyDown={(e) => handleSortKey(e, 'orderStatus')}
              role="button"
              tabIndex="0"
              aria-sort={sortConfig.key === 'orderStatus' ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
              aria-label="Sort by Order Status"
            >
              <div className="header-content">
                Order Status {renderSortIcon('orderStatus')}
              </div>
            </th>
            <th style={{ width: '100px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty-message">No customers found.</td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <input 
                    type="checkbox" 
                    checked={selectedIds.includes(customer.id)}
                    onChange={() => onSelectToggle(customer.id)}
                    aria-label={`Select ${customer.name}`}
                  />
                </td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>{customer.orderId || '-'}</td>
                <td>{customer.orderDate ? new Date(customer.orderDate).toLocaleDateString() : '-'}</td>
                <td>
                  <span className={`status-badge ${customer.orderStatus ? customer.orderStatus.toLowerCase() : ''}`}>
                    {customer.orderStatus ? customer.orderStatus.replace('_', ' ') : ''}
                  </span>
                </td>
                <td className="actions-cell">
                  <button onClick={() => onView(customer)} className="btn-view" aria-label={`View ${customer.name}`} title="View" disabled={isLoading}>
                    <Eye size={18} aria-hidden="true" />
                  </button>
                  <button onClick={() => onEdit(customer)} className="btn-edit" aria-label={`Edit ${customer.name}`} title="Edit" disabled={isLoading}>
                    <Pencil size={18} aria-hidden="true" />
                  </button>
                  <button onClick={() => onDelete(customer.id)} className="btn-delete" aria-label={`Delete ${customer.name}`} title="Delete" disabled={isLoading}>
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(CustomerTable);
