import axios from 'axios';
import { storage } from '../utils/storageUtils';

const CACHE_KEYS = {
  CUSTOMERS: 'erp_customers_cache',
  LAST_QUERY: 'erp_last_search_query',
  LAST_PAGE: 'erp_last_page',
  LAST_SORT: 'erp_last_sort'
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: `${API_BASE}/customers`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const customerService = {
  searchCustomers: async (query = '', page = 0, size = 10, sortBy = 'id', direction = 'asc') => {
    try {
      const response = await api.get(`/search`, {
        params: { query, page, size, sortBy, direction },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching customers:', error);
      throw error;
    }
  },

  sendEmail: async (customerIds, status) => {
    try {
      const response = await api.post('/send-email', {
        customerIds,
        status,
      });
      return response.data;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  },

  addCustomer: async (customerData) => {
    try {
      const response = await api.post('', customerData);
      return response.data;
    } catch (error) {
      console.error('Error adding customer:', error);
      throw error;
    }
  },

  updateCustomerStatus: async (id, status) => {
    try {
      const response = await api.put(`/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating customer status:', error);
      throw error;
    }
  },

  updateCustomer: async (id, customerData) => {
    try {
      const response = await api.put(`/${id}`, customerData);
      return response.data;
    } catch (error) {
      console.error('Error updating customer:', error);
      throw error;
    }
  },

  deleteCustomer: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting customer:', error);
      throw error;
    }
  },

  // Cache persistence methods
  getCachedCustomers: () => storage.get(CACHE_KEYS.CUSTOMERS),
  setCachedCustomers: (data) => storage.set(CACHE_KEYS.CUSTOMERS, data),
  
  getPersistedState: () => ({
    query: storage.get(CACHE_KEYS.LAST_QUERY, ''),
    page: storage.get(CACHE_KEYS.LAST_PAGE, 1),
    sort: storage.get(CACHE_KEYS.LAST_SORT, { key: 'id', direction: 'desc' })
  }),

  persistState: (query, page, sort) => {
    storage.set(CACHE_KEYS.LAST_QUERY, query);
    storage.set(CACHE_KEYS.LAST_PAGE, page);
    storage.set(CACHE_KEYS.LAST_SORT, sort);
  }
};
