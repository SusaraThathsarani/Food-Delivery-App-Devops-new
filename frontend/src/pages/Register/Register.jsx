import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import { FaUser, FaLock } from 'react-icons/fa';

const API_BASE = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:4000/api`;

function Register() {
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          username: form.username, 
          password: form.password 
        })
      });
      const data = await res.json();
      
      if (res.ok) {
        setMessage(data.message || 'Registration successful! Redirecting to login...');
        localStorage.setItem('user', JSON.stringify({ username: form.username }));
        
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Error registering user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>CREATE ACCOUNT</h2>
        <div className="register-icon">
          <FaUser size={50} />
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              name="username"
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
              disabled={loading}
            />
            <FaUser className="input-icon" />
          </div>
          <div className="input-group">
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
            <FaLock className="input-icon" />
          </div>
          <div className="input-group">
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
            <FaLock className="input-icon" />
          </div>
          <button 
            type="submit"
            disabled={loading}
          >
            {loading ? 'REGISTERING...' : 'REGISTER'}
          </button>
        </form>
        
        {message && <p className="message success">{message}</p>}
        {error && <p className="message error">{error}</p>}
        
        <div className="auth-link">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;