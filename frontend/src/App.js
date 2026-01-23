import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import Welcome from './pages/Welcome/Welcome';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import MyOrder from './pages/MyOrder/MyOrder';
import AdminOrder from './pages/AdminOrder/AdminOrder';
import Navbar from './Components/Navbar';
import './styles.css';

function AppContent({ cart, addToCart, updateQty, clearCart }) {
  const location = useLocation();
  const hideNavbarRoutes = ['/login', '/register', '/welcome', '/'];
  const showNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar cartCount={cart.reduce((s, i) => s + i.qty, 0)} />}
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} updateQty={updateQty} clearCart={clearCart} />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/myorders" element={<MyOrder />} />
        <Route path="/admin/orders" element={<AdminOrder />} />
      </Routes>
    </>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    setCart(prev => {
      const exists = prev.find(p => p._id === item._id);
      if (exists)
        return prev.map(p =>
          p._id === item._id ? { ...p, qty: p.qty + 1 } : p
        );
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function updateQty(id, qty) {
    setCart(prev =>
      prev
        .map(p => (p._id === id ? { ...p, qty } : p))
        .filter(p => p.qty > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <Router>
      <AppContent 
        cart={cart} 
        addToCart={addToCart} 
        updateQty={updateQty} 
        clearCart={clearCart}
      />
    </Router>
  );
}
