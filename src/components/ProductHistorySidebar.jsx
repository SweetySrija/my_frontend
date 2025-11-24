import React from 'react';
export default function ProductHistorySidebar({ product, onClose }) {
  return (
    <div style={{ width: 320, padding: 12, background:'#fff', borderLeft:'1px solid #eee' }}>
      <h4>History for {product?.name}</h4>
      <p>Implement side panel to fetch /api/products/:id/history</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}