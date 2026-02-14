import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';
import { FaUser, FaLock } from 'react-icons/fa';

const API_BASE = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:4000/api`;

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/login`, {
        username,
        password,
      });
      const storedUsername = res.data.username || res.data.user?.username || username;
      localStorage.setItem('token', res.data.token || '');
      localStorage.setItem('user', JSON.stringify({ username: storedUsername }));
      
      setMessage(res.data.message || 'Login successful!');
      
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-header">USER LOGIN</h2>
        <div className="user-icon">
          <FaUser size={50} />
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
            <FaUser className="input-icon" />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
            <FaLock className="input-icon" />
          </div>
          <div className="options">
            <label>
              <input type="checkbox" disabled={loading} /> Remember me
            </label>
            <a href="#" className="forgot-link">Forgot Password?</a>
          </div>
          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? 'LOGGING IN...' : 'LOG IN'}
          </button>
        </form>
        
        {message && <p className="login-message success">{message}</p>}
        {error && <p className="login-message error">{error}</p>}
        
        <div className="auth-link">
          <p>Do not have an account? <Link to="/register">Register here</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;