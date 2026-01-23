import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import axios from 'axios';

export default function Welcome() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ 
    username: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:4000/api/login', loginForm);
      // backend currently returns { message, username } (no token/user object)
      // store token if provided, otherwise keep empty string
      localStorage.setItem('token', res.data.token || '');
      // create a user object from response.username if res.data.user is not provided
      const userObj = res.data.user || { username: res.data.username || loginForm.username };
      localStorage.setItem('user', JSON.stringify(userObj));
      setMessage('Login successful! Redirecting to home...');
      // navigate to the actual home page (was navigating to '/', which is Welcome)
      setTimeout(() => navigate('/home'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (registerForm.password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post('http://localhost:4000/api/register', {
        username: registerForm.username,
        password: registerForm.password
      });
      setMessage(res.data.message || 'Registration successful! Please login.');
      setRegisterForm({ username: '', password: '', confirmPassword: '' });
      setTimeout(() => setIsLogin(true), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="welcome-container">
      <div className="welcome-background"></div>
      
      <div className="welcome-content">
        {/* Left Section - Info */}
        <div className="welcome-info">
          <div className="welcome-logo">
            <span className="logo-icon">🍉</span>
            <h1>Fresh Delivery</h1>
          </div>
          <p className="welcome-tagline">Order fresh fruits delivered to your doorstep</p>
          
          <div className="welcome-features">
            <div className="feature">
              <div className="feature-icon">🚀</div>
              <div>
                <h3>Fast Delivery</h3>
                <p>Get your fruits within 30 minutes</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">✅</div>
              <div>
                <h3>Quality Assured</h3>
                <p>Fresh and organic fruits only</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <div>
                <h3>Best Prices</h3>
                <p>Competitive rates guaranteed</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <div>
                <h3>Secure Payment</h3>
                <p>Safe and encrypted transactions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Forms */}
        <div className="welcome-form-container">
          <div className="form-toggle">
            <button
              className={`toggle-btn ${isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(true);
                setError('');
                setMessage('');
              }}
            >
              Login
            </button>
            <button
              className={`toggle-btn ${!isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(false);
                setError('');
                setMessage('');
              }}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form onSubmit={handleLogin} className="welcome-form">
              <h2>Welcome Back</h2>
              <p className="form-subtitle">Sign in to your account</p>

              <div className="form-group">
                <label htmlFor="login-username">Username</label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input
                    id="login-username"
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={loginForm.username}
                    onChange={handleLoginChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    id="login-password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {error && <div className="alert alert-error">{error}</div>}
              {message && <div className="alert alert-success">{message}</div>}

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              <div className="form-footer">
                <a href="#">Forgot password?</a>
              </div>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegister} className="welcome-form">
              <h2>Create Account</h2>
              <p className="form-subtitle">Join us for fresh deliveries</p>

              <div className="form-group">
                <label htmlFor="register-username">Username</label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input
                    id="register-username"
                    type="text"
                    name="username"
                    placeholder="Choose a username"
                    value={registerForm.username}
                    onChange={handleRegisterChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="register-password">Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    placeholder="Create a password (min 6 chars)"
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="register-confirm">Confirm Password</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    id="register-confirm"
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={registerForm.confirmPassword}
                    onChange={handleRegisterChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {error && <div className="alert alert-error">{error}</div>}
              {message && <div className="alert alert-success">{message}</div>}

              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>

              <div className="form-footer">
                <label className="terms">
                  <input type="checkbox" required disabled={loading} />
                  <span>I agree to Terms & Conditions</span>
                </label>
              </div>
            </form>
          )}

          <button 
            className="guest-btn"
            onClick={() => navigate('/')}
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
}