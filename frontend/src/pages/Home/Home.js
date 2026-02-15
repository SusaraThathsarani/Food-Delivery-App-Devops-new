import React, { useEffect, useState } from 'react';
import { getFruits } from '../../api';
import './Home.css';
import { FaSearch, FaStar } from 'react-icons/fa';
import backgroundImg from './background.jpg';
import deliveryIcon from '../../assets/feature-delivery.svg';
import organicIcon from '../../assets/feature-organic.svg';
import secureIcon from '../../assets/feature-secure.svg';
import qualityIcon from '../../assets/feature-quality.svg';

export default function Home({ addToCart }) {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setLoading(true);
    getFruits()
      .then(setFruits)
      .catch(err => {
        console.error('Error fetching foods:', err);
        setFruits([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const fallbackImages = {
    Apple: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&h=350",
    Banana: "https://images.pexels.com/photos/461208/pexels-photo-461208.jpeg?auto=compress&cs=tinysrgb&h=350",
    Orange: "https://tse4.mm.bing.net/th/id/OIP.WRo7yM7Bwqq7_kleAb2zhQHaHa?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3"
  };

  // Filter fruits based on search and category
  const filteredFruits = fruits.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories
  const categories = ['all', ...new Set(fruits.map(f => f.category).filter(Boolean))];

  return (
    <div className="home-container" style={{ backgroundImage: `url(${backgroundImg})` }}>
      {/* Hero/Welcome Banner */}
      <section className="hero-banner">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">🍎 100% Fresh</span>
          <h1 className="hero-title">
            Thathsarani A.A.S. <span className="gradient-text">Fruits</span>
          </h1>
          <p className="hero-subtitle">Farm-fresh produce delivered right to your doorstep. Quality you can taste!</p>
          <div className="hero-search">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search for your favorite fruits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="hero-features">
          <div className="hero-feature">
            <div className="feature-icon-wrapper">
              <img src={deliveryIcon} alt="Fast Delivery" className="feature-icon-img" />
            </div>
            <div className="feature-text">
              <h4>Fast Delivery</h4>
              <p>Within 2 hours</p>
            </div>
          </div>
          <div className="hero-feature">
            <div className="feature-icon-wrapper">
              <img src={organicIcon} alt="100% Organic" className="feature-icon-img" />
            </div>
            <div className="feature-text">
              <h4>100% Organic</h4>
              <p>Farm fresh quality</p>
            </div>
          </div>
          <div className="hero-feature">
            <div className="feature-icon-wrapper">
              <img src={secureIcon} alt="Safe & Secure" className="feature-icon-img" />
            </div>
            <div className="feature-text">
              <h4>Safe & Secure</h4>
              <p>Trusted by 1000+</p>
            </div>
          </div>
          <div className="hero-feature">
            <div className="feature-icon-wrapper">
              <img src={qualityIcon} alt="Best Quality" className="feature-icon-img" />
            </div>
            <div className="feature-text">
              <h4>Best Quality</h4>
              <p>Premium products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="page">
        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="category-filter">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        )}

        <h2 className="section-title">
          {selectedCategory === 'all' ? 'Our Products' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
          <span className="product-count">({filteredFruits.length} items)</span>
        </h2>

        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading fresh products...</p>
          </div>
        ) : filteredFruits.length > 0 ? (
          <div className="grid">
            {filteredFruits.map((item, index) => (
              <div key={item._id} className="card" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="card-badge">Fresh</div>
                <div className="image">
                  <img src={item.image || fallbackImages[item.name]} alt={item.name} />
                </div>
                <div className="card-content">
                  <h3>{item.name}</h3>
                  <p>{item.description || 'Fresh and delicious, handpicked for quality'}</p>
                  <div className="rating">
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <span>(4.8)</span>
                  </div>
                  <div className="price-row">
                    <div className="price-wrapper">
                      <span className="price">${item.price}</span>
                      <span className="price-unit">/kg</span>
                    </div>
                    <button className="add-btn" onClick={() => addToCart(item)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-items">
            <div className="no-items-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filter to find what you're looking for</p>
          </div>
        )}
      </div>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🌱</div>
            <h3>Fresh from Farm</h3>
            <p>Direct from local farmers to ensure maximum freshness</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💯</div>
            <h3>Quality Guaranteed</h3>
            <p>100% money-back guarantee on all products</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Delivery</h3>
            <p>Same-day delivery available in your area</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💳</div>
            <h3>Secure Payment</h3>
            <p>Safe and encrypted payment methods</p>
          </div>
        </div>
      </section>
    </div>
  );
}
