import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';
import { FaUser, FaLock, FaRocket, FaCheckCircle, FaDollarSign, FaShieldAlt, FaStar, FaApple, FaGooglePlay, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:4000/api`;

export default function Welcome() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ 
    username: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      const res = await axios.post(`${API_BASE}/login`, loginForm);
      localStorage.setItem('token', res.data.token || '');
      const userObj = res.data.user || { username: res.data.username || loginForm.username };
      localStorage.setItem('user', JSON.stringify(userObj));
      setMessage('Login successful! Redirecting...');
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
      const res = await axios.post(`${API_BASE}/register`, {
        username: registerForm.username,
        password: registerForm.password
      });
      setMessage(res.data.message || 'Registration successful! Please login.');
      setRegisterForm({ username: '', password: '', confirmPassword: '' });
      setTimeout(() => setIsLogin(true), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-welcome">
      {/* Navigation */}
      <nav className={`modern-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <span className="nav-logo-icon">🍉</span>
            <span className="nav-logo-text">Fresh<span className="highlight">Delivery</span></span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#testimonials">Reviews</a>
            <button className="nav-btn" onClick={() => setShowAuthModal(true)}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">🎉 Launch Offer: 40% Off First Order</div>
            <h1 className="hero-title">
              Farm-Fresh <span className="gradient-text">Fruits</span><br/>
              Delivered in <span className="gradient-text">40 Minutes</span>
            </h1>
            <p className="hero-subtitle">
              Experience the freshest organic fruits delivered straight from local farms to your doorstep. 
              Quality guaranteed, always fresh, always on time.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary-large" onClick={() => setShowAuthModal(true)}>
                Order Now <FaRocket />
              </button>
              <button className="btn-secondary-large" onClick={() => navigate('/home')}>
                Browse Menu
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">4.9</div>
                <div className="stat-label">Rating</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Organic</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="floating-card card-1">
              <img src="/images/food-delivery-bg.jpg" alt="Fresh Fruits" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Why Choose Fresh Delivery?</h2>
            <p>We're committed to bringing you the best quality produce with unmatched service</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon orange">
                <FaRocket />
              </div>
              <h3>Lightning Fast</h3>
              <p>Get your fresh fruits delivered within 30 minutes. We value your time as much as quality.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon green">
                <FaCheckCircle />
              </div>
              <h3>100% Organic</h3>
              <p>All our products are certified organic, sourced directly from trusted local farms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon blue">
                <FaDollarSign />
              </div>
              <h3>Best Prices</h3>
              <p>Competitive pricing with no hidden fees. Quality produce shouldn't break the bank.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon purple">
                <FaShieldAlt />
              </div>
              <h3>Secure Payment</h3>
              <p>Bank-level encryption for all transactions. Your data is safe with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Three simple steps to fresh, organic fruits at your doorstep</p>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Choose Your Fruits</h3>
              <p>Browse our wide selection of fresh, organic fruits and add them to your cart</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Place Your Order</h3>
              <p>Complete your purchase with our secure checkout process in seconds</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Enjoy Fresh Delivery</h3>
              <p>Receive your order within 30 minutes, fresh and ready to enjoy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <p>Join thousands of satisfied customers</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p>"Best fruit delivery service! Always fresh, always on time. Highly recommended!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div>
                  <div className="author-name">John Smith</div>
                  <div className="author-role">Regular Customer</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p>"The quality is outstanding! I love that everything is organic and locally sourced."</p>
              <div className="testimonial-author">
                <div className="author-avatar">👩</div>
                <div>
                  <div className="author-name">Sarah Johnson</div>
                  <div className="author-role">Health Enthusiast</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p>"Super convenient and reliable. The 30-minute delivery is a game changer!"</p>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div>
                  <div className="author-name">Mike Davis</div>
                  <div className="author-role">Busy Professional</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="modern-footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🍉 FreshDelivery</h3>
              <p>Bringing farm-fresh organic fruits to your doorstep in 30 minutes.</p>
              <div className="social-links">
                <a href="#"><FaFacebook /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaInstagram /></a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#testimonials">Testimonials</a>
            </div>
            <div className="footer-section">
              <h4>Download App</h4>
              <button className="app-button"><FaApple /> App Store</button>
              <button className="app-button"><FaGooglePlay /> Google Play</button>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 FreshDelivery. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAuthModal(false)}>×</button>
            <div className="modal-content">
              <div className="auth-tabs">
                <button 
                  className={`auth-tab ${isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button 
                  className={`auth-tab ${!isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(false)}
                >
                  Register
                </button>
              </div>

              <h2>{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
              <p className="auth-subtitle">{isLogin ? 'Sign in to continue' : 'Join us today'}</p>

              {message && <div className="alert success">{message}</div>}
              {error && <div className="alert error">{error}</div>}

              {isLogin ? (
                <form onSubmit={handleLogin} className="auth-form">
                  <div className="form-group">
                    <label>Username</label>
                    <div className="input-group">
                      <FaUser className="input-icon" />
                      <input
                        type="text"
                        name="username"
                        placeholder="Enter username"
                        value={loginForm.username}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Password</label>
                    <div className="input-group">
                      <FaLock className="input-icon" />
                      <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-submit" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign In'}
                  </button>

                  <div className="auth-footer">
                    <a href="#" className="link">Forgot password?</a>
                    <span> · </span>
                    <a href="#" className="link" onClick={() => navigate('/home')}>Continue as Guest</a>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="auth-form">
                  <div className="form-group">
                    <label>Username</label>
                    <div className="input-group">
                      <FaUser className="input-icon" />
                      <input
                        type="text"
                        name="username"
                        placeholder="Choose username"
                        value={registerForm.username}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Password</label>
                    <div className="input-group">
                      <FaLock className="input-icon" />
                      <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <div className="input-group">
                      <FaLock className="input-icon" />
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={registerForm.confirmPassword}
                        onChange={handleRegisterChange}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-submit" disabled={loading}>
                    {loading ? 'Creating account...' : 'Create Account'}
                  </button>

                  <div className="auth-footer">
                    <a href="#" className="link" onClick={() => navigate('/home')}>Continue as Guest</a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
