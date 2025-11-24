import React, { useRef } from 'react';
import API from '../api';

export default function CSVImportExport({ onSuccess }) {
  const ref = useRef();

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData(); fd.append('csvFile', file);
    try {
      const res = await API.post('/products/import', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
      alert('Imported: ' + JSON.stringify(res.data));
      if (onSuccess) onSuccess();
    } catch (err) {
      alert('Import failed');
    } finally { e.target.value = null; }
  };

  return (
    <>
      <label className="btn" style={{ background: '#ddd', padding: '6px 10px', borderRadius: 4, cursor: 'pointer' }}>
        📥 Import
        <input ref={ref} type="file" accept=".csv" onChange={handleFile} style={{ display: 'none' }} />
      </label>
    </>
  );
}