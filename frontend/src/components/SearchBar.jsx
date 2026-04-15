import React, { useState, useEffect, useCallback, useMemo } from 'react';
import debounce from 'lodash/debounce';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Debounced search logic to prevent excessive API calls
  const debouncedSearch = useMemo(
    () => debounce((query) => {
      onSearch(query);
    }, 500),
    [onSearch]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  return (
    <div className="search-bar" role="search">
      <label htmlFor="customer-search" className="visually-hidden">Search customers by name or email</label>
      <input
        id="customer-search"
        type="search"
        placeholder="Search customers by name or email..."
        aria-label="Search customers by name or email"
        value={searchTerm}
        onChange={handleChange}
        autoFocus
      />
    </div>
  );
};

export default React.memo(SearchBar);
