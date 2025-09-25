import React from 'react';

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search by name or email"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ width: 320, height: 32, fontSize: 16 }}
    />
  );
};

export default SearchBar;