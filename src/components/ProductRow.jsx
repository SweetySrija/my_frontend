import React, { useState, useEffect } from 'react';
import API from '../api';

export default function ProductRow({ product, onSave, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [edit, setEdit] = useState({ ...product });
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => setEdit({ ...product }), [product]);

  const save = async () => {
    try {
      const res = await API.put(`/products/${product.id}`, edit);
      if (res.data && res.data.product) onSave(res.data.product);
      else if (res.data.product) onSave(res.data.product);
      setIsEditing(false);
    } catch (err) { alert('Save failed'); }
  };

  const toggleHistory = async () => {
    if (!showHistory) {
      try {
        const res = await API.get(`/products/${product.id}/history`);
        setHistory(res.data.data || []);
      } catch (err) { alert('History load failed'); return; }
    }
    setShowHistory(!showHistory);
  };

  return (
    <>
      <tr>
        <td>{product.id}</td>
        <td>{isEditing ? <input value={edit.name||''} onChange={e=>setEdit({...edit, name:e.target.value})} /> : product.name}</td>
        <td>{isEditing ? <input value={edit.unit||''} onChange={e=>setEdit({...edit, unit:e.target.value})} /> : product.unit}</td>
        <td>{isEditing ? <input value={edit.category||''} onChange={e=>setEdit({...edit, category:e.target.value})} /> : product.category}</td>
        <td>{isEditing ? <input value={edit.brand||''} onChange={e=>setEdit({...edit, brand:e.target.value})} /> : product.brand}</td>
        <td>{isEditing ? <input type="number" value={edit.stock||0} onChange={e=>setEdit({...edit, stock:Number(e.target.value)})} /> : product.stock}</td>
        <td><span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></td>
        <td>
          {isEditing ? (
            <>
              <button className="btn save" onClick={save}>Save</button>
              <button className="btn" onClick={() => { setIsEditing(false); setEdit({...product}); }}>Cancel</button>
            </>
          ) : (
            <>
              <button className="btn primary" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="btn" onClick={toggleHistory}>{showHistory ? 'Hide' : 'History'}</button>
              <button className="btn danger" onClick={onDelete}>Delete</button>
            </>
          )}
        </td>
      </tr>

      {showHistory && (
        <tr>
          <td colSpan="8">
            {history.length === 0 ? <div style={{ padding: 8 }}>No history</div> : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr><th>Change</th><th>Reason</th><th>Before</th><th>After</th><th>Date</th></tr></thead>
                <tbody>
                  {history.map(h => (
                    <tr key={h.id}>
                      <td>{h.change_amount}</td>
                      <td>{h.reason}</td>
                      <td>{h.before_qty}</td>
                      <td>{h.after_qty}</td>
                      <td>{h.change_date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </td>
        </tr>
      )}
    </>
  );
}