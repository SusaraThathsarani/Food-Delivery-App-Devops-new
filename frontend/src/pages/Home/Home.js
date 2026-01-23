import React, { useEffect, useState } from 'react';
import { getFruits } from '../../api';
import './Home.css';
import { FaClock, FaTruck, FaStar } from 'react-icons/fa';
import backgroundImg from './background.jpg';  // Add this line

export default function Home({ addToCart }) {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="home-container" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${backgroundImg})` }}>
      {/* Hero/Welcome Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Fresh & Delicious Fruits</h1>
          <p>Order your favorite fruits and get them delivered to your doorstep</p>
        </div>
        <div className="hero-features">
          <div className="hero-feature">
            <span className="feature-icon">🚚</span>
            <span>Fast Delivery</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">⭐</span>
            <span>Quality Assured</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">💰</span>
            <span>Best Prices</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="page">
        <h2>Our Products</h2>
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : fruits.length > 0 ? (
          <div className="grid">
            {fruits.map(item => (
              <div key={item._id} className="card">
                <div className="image">
                  <img src={item.image || fallbackImages[item.name]} alt={item.name} />
                </div>
                <h3>{item.name}</h3>
                <p>{item.description || 'Fresh and delicious'}</p>
                <div className="price-row">
                  <span>${item.price}</span>
                  <button onClick={() => addToCart(item)}>Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-items">No products available</div>
        )}
      </div>
    </div>
  );
}
