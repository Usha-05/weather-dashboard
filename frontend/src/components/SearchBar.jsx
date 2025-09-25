
import React from 'react';

export default function SearchBar({ value, onChange, onSearch, onLocation }) {
  return (
    <div className="searchbar">
      <input
        type="text"
        placeholder="Search city (e.g., London)"
        value={value}
        onChange={e=>onChange(e.target.value)}
        onKeyDown={e=> e.key === 'Enter' && onSearch()}
      />
      <button onClick={onSearch}>Search</button>
      <button onClick={onLocation}>Use my location</button>
    </div>
  );
}
