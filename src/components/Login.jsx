import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      nav('/');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={submit} style={{ width: 340, background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.06)' }}>
        <h3>Login</h3>
        <input className="input-small" placeholder="username" value={username} onChange={e => setUsername(e.target.value)} /><br /><br />
        <input type="password" className="input-small" placeholder="password" value={password} onChange={e => setPassword(e.target.value)} /><br /><br />
        <button className="btn primary" type="submit">Login</button>
      </form>
    </div>
  );
}