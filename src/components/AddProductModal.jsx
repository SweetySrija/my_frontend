import React from 'react';
export default function AddProductModal({ onClose, onAdded }) {
  return (
    <div style={{ padding: 12, background:'#fff', borderRadius:6 }}>
      <p>Add Product modal placeholder — implement form and call /api/products to create.</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}