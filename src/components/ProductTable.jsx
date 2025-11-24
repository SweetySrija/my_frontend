import React from 'react';
import ProductRow from './ProductRow';

export default function ProductTable({ products, setProducts, refresh }) {
  const onSave = (updated) => setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));

  const onDelete = async (id) => {
    if (!window.confirm('Delete product?')) return;
    try {
      await fetch(`http://localhost:4000/api/products/${id}`, { method: 'DELETE' });
      setProducts(prev => prev.filter(p => p.id !== id));
      if (refresh) refresh();
    } catch (err) { alert('Delete failed'); }
  };

  return (
    <table className="table">
      <thead><tr><th>ID</th><th>Name</th><th>Unit</th><th>Category</th><th>Brand</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        {products.map(p => <ProductRow key={p.id} product={p} onSave={onSave} onDelete={() => onDelete(p.id)} />)}
      </tbody>
    </table>
  );
}