import React, { useEffect, useState } from 'react';
import API from '../api';
import ProductTable from './ProductTable';
import CSVImportExport from './CSVImportExport';

export default function ProductPage() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});

  const fetchProducts = async (p = 1) => {
    try {
      const res = await API.get('/products', { 
        params: { page: p, limit: 20, name: search, category }
      });

      setProducts(res.data.data);
      setMeta(res.data.meta || {});
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch whenever search/category changes
  useEffect(() => { 
    fetchProducts(1); 
  }, [search, category]);

  // Load category dropdown list
  useEffect(() => {
    API.get('/products')
      .then(r => {
        const cats = [...new Set(r.data.map(x => x.category).filter(Boolean))];
        setCategories(cats);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="container">

      <h1>Inventory</h1>

      <div className="header">

        <div className="left-controls">
          <input
            className="input-small"
            placeholder="Search by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <input
            className="input-small"
            placeholder="Search by category..."
            value={category}
            onChange={e => setCategory(e.target.value)}
          />

          <button className="btn" onClick={() => alert('Add product modal placeholder')}>
            ➕ Add New Product
          </button>
        </div>

        <div className="right-controls">
          <CSVImportExport onSuccess={() => fetchProducts(page)} />

          <button
            className="btn"
            onClick={() =>
              window.open('http://localhost:4000/api/products/export', '_blank')
            }
          >
            📤 Export
          </button>
        </div>

      </div>

      <ProductTable
        products={products}
        setProducts={setProducts}
        refresh={() => fetchProducts(page)}
      />

      {meta && meta.totalPages > 1 && (
        <div style={{ marginTop: 12 }}>
          <button
            onClick={() => {
              if (page > 1) {
                setPage(page - 1);
                fetchProducts(page - 1);
              }
            }}
          >
            Prev
          </button>

          <span style={{ margin: '0 8px' }}>
            Page {meta.page} / {meta.totalPages}
          </span>

          <button
            onClick={() => {
              if (page < meta.totalPages) {
                setPage(page + 1);
                fetchProducts(page + 1);
              }
            }}
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}