import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBox, FaShoppingCart, FaUsers } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="admin-navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <FaTachometerAlt className="brand-icon" />
          <h1>Admin Dashboard</h1>
        </div>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''}>
              <FaTachometerAlt /> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/products" className={isActive('/products') ? 'active' : ''}>
              <FaBox /> Products
            </Link>
          </li>
          <li>
            <Link to="/orders" className={isActive('/orders') ? 'active' : ''}>
              <FaShoppingCart /> Orders
            </Link>
          </li>
          <li>
            <Link to="/users" className={isActive('/users') ? 'active' : ''}>
              <FaUsers /> Users
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
