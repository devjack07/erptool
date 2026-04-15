import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import SearchBar from './components/SearchBar';
import CustomerTable from './components/CustomerTable';
import Pagination from './components/Pagination';
import EmailAction from './components/EmailAction';
import TableSkeleton from './components/TableSkeleton';
import { customerService } from './services/customerService';
import './App.css';

// Lazy load modals for zero-delay initial paint
const CustomerModal = lazy(() => import('./components/CustomerModal'));
const ConfirmModal = lazy(() => import('./components/ConfirmModal'));

const App = () => {
  // Load persisted state on mount
  const initialState = useMemo(() => customerService.getPersistedState(), []);

  const [customers, setCustomers] = useState(() => customerService.getCachedCustomers()?.content || []);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // UI already has cache or skeleton
  
  // Search & Pagination state - initialized from persistence
  const [query, setQuery] = useState(initialState.query);
  const [sortConfig, setSortConfig] = useState(initialState.sort);
  const [currentPage, setCurrentPage] = useState(initialState.page);
  const [totalPages, setTotalPages] = useState(() => customerService.getCachedCustomers()?.totalPages || 0);
  const itemsPerPage = 10;

  // Persist state when it changes
  useEffect(() => {
    customerService.persistState(query, currentPage, sortConfig);
  }, [query, currentPage, sortConfig]);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [modalMode, setModalMode] = useState('add');

  // Confirmation Modal State
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Memoized Fetch logic with Stale-While-Revalidate pattern
  const fetchCustomers = useCallback(async (isInitial = false) => {
    // Show skeleton only if we have NO data (cache miss)
    if (customers.length === 0) setIsLoading(true);
    
    try {
      const data = await customerService.searchCustomers(
        query,
        currentPage - 1,
        itemsPerPage,
        sortConfig.key,
        sortConfig.direction
      );
      
      setCustomers(data.content || []);
      setTotalPages(data.totalPages || 0);
      
      // Update cache
      customerService.setCachedCustomers(data);
    } catch (err) {
      toast.error('Failed to fetch customers.');
    } finally {
      setIsLoading(false);
    }
  }, [query, currentPage, sortConfig, customers.length]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  // CRUD Handlers - Memoized to prevent child re-renders
  const handleOpenAddModal = useCallback(() => {
    setModalMode('add');
    setEditCustomer(null);
    setModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((customer) => {
    setModalMode('edit');
    setEditCustomer(customer);
    setModalOpen(true);
  }, []);

  const handleOpenViewModal = useCallback((customer) => {
    setModalMode('view');
    setEditCustomer(customer);
    setModalOpen(true);
  }, []);

  const handleSaveCustomer = useCallback(async (formData) => {
    const savePromise = modalMode === 'add' 
      ? customerService.addCustomer(formData)
      : customerService.updateCustomer(editCustomer.id, formData);

    toast.promise(savePromise, {
      loading: 'Saving...',
      success: 'Customer saved successfully!',
      error: 'Operation failed.',
    }).then(() => {
      setModalOpen(false);
      fetchCustomers();
    });
  }, [modalMode, editCustomer, fetchCustomers]);

  const handleDeleteClick = useCallback((id) => {
    setDeleteId(id);
    setConfirmOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    try {
      await customerService.deleteCustomer(deleteId);
      toast.success('Deleted successfully!');
      setConfirmOpen(false);
      fetchCustomers();
    } catch (err) {
      toast.error('Failed to delete.');
    }
  }, [deleteId, fetchCustomers]);

  const handleSelectToggle = useCallback((id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }, []);

  const handleSelectAll = useCallback((checked) => {
    if (checked) {
      setCustomers(current => {
        const ids = current.map(c => c.id);
        setSelectedIds(prev => [...new Set([...prev, ...ids])]);
        return current;
      });
    } else {
      setCustomers(current => {
        const ids = current.map(c => c.id);
        setSelectedIds(prev => prev.filter(id => !ids.includes(id)));
        return current;
      });
    }
  }, []);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
    setCurrentPage(1);
  }, []);

  const handleSendEmail = useCallback(async (status) => {
    const emailPromise = customerService.sendEmail(selectedIds, status);
    toast.promise(emailPromise, {
      loading: 'Sending...',
      success: 'Emails sent!',
      error: 'Failed to send emails.',
    }).then(() => {
      setSelectedIds([]);
      fetchCustomers();
    });
  }, [selectedIds, fetchCustomers]);

  const handleSearch = useCallback((q) => {
    setQuery(q);
    setCurrentPage(1);
  }, []);

  // Performance optimized rendering with Skeleton UI integration
  return (
    <div className="dashboard-container">
      <Toaster position="top-right" />

      <div className="dashboard-header-row">
        <header className="dashboard-header">
          <h1>Mini ERP Dashboard</h1>
          <p>Complete customer lifecycle management.</p>
        </header>
        <button className="btn-add-customer" onClick={handleOpenAddModal}>
          + Add Customer
        </button>
      </div>
      
      <main className="dashboard-content">
        <div className="action-row">
          <SearchBar onSearch={handleSearch} />
          <EmailAction 
            selectedCount={selectedIds.length} 
            onSendEmail={handleSendEmail} 
            isLoading={isLoading} 
          />
        </div>

        <div className="table-wrapper">
          {isLoading && customers.length === 0 ? (
            <TableSkeleton />
          ) : (
            <CustomerTable 
              customers={customers} 
              selectedIds={selectedIds}
              onSelectToggle={handleSelectToggle}
              onSelectAll={handleSelectAll}
              onSort={handleSort}
              sortConfig={sortConfig}
              onView={handleOpenViewModal}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          )}
        </div>

        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage} 
        />
      </main>

      <Suspense fallback={null}>
        {modalOpen && (
          <CustomerModal 
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onSave={handleSaveCustomer}
            customer={editCustomer}
            mode={modalMode}
          />
        )}
        {confirmOpen && (
          <ConfirmModal
            isOpen={confirmOpen}
            onClose={() => setConfirmOpen(false)}
            onConfirm={handleConfirmDelete}
            title="Confirm Deletion"
          />
        )}
      </Suspense>
    </div>
  );
};

export default React.memo(App);
