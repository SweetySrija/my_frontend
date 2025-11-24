import React from 'react';
export default function SearchFilter({ search, setSearch, category, setCategory, categories }) {
  return (
    <div style={{ display:'flex', gap:8 }}>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="">All</option>
        {categories.map((c,i)=> <option key={i} value={c}>{c}</option>)}
      </select>
    </div>
  );
}