import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyOrder.css';
import { FaArrowLeft } from 'react-icons/fa';

function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div className="p-6 myorder-page">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/home')}>
          <FaArrowLeft /> Back to Home
        </button>
        <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      </div>
      {orders.map(order => (
        <div key={order._id} className="border rounded p-4 mb-3">
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Total:</strong> ${order.total}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
