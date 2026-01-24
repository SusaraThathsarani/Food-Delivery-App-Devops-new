import React, { useState, useEffect } from 'react';
import { FaCheck, FaTimes, FaTrash, FaClock, FaShippingFast, FaCheckCircle } from 'react-icons/fa';
import { getOrders, updateOrderStatus, deleteOrder } from '../services/api';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Failed to fetch orders');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      alert('Order status updated successfully!');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await deleteOrder(orderId);
        alert('Order deleted successfully!');
        fetchOrders();
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Failed to delete order');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <FaClock />;
      case 'processing':
        return <FaShippingFast />;
      case 'delivered':
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Orders Management</h1>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="no-orders">
            <p>No orders found</p>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} className={`order-card status-${order.status}`}>
              <div className="order-header-section">
                <div className="order-id">
                  <strong>Order ID:</strong> {order._id}
                </div>
                <div className={`order-status ${order.status}`}>
                  {getStatusIcon(order.status)}
                  <span>{order.status}</span>
                </div>
              </div>

              <div className="order-details">
                <div className="order-info">
                  <p><strong>User:</strong> {order.userId || 'N/A'}</p>
                  <p><strong>Total Price:</strong> ${order.totalPrice?.toFixed(2) || '0.00'}</p>
                  <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                </div>

                <div className="order-items">
                  <h4>Items:</h4>
                  <ul>
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <li key={index}>
                          {item.productId?.name || item.name || 'Unknown'} - 
                          Qty: {item.quantity} - 
                          ${(item.price * item.quantity).toFixed(2)}
                        </li>
                      ))
                    ) : (
                      <li>No items</li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="order-actions">
                <div className="status-buttons">
                  <button
                    className="btn-status pending"
                    onClick={() => handleStatusChange(order._id, 'pending')}
                    disabled={order.status === 'pending'}
                  >
                    <FaClock /> Pending
                  </button>
                  <button
                    className="btn-status processing"
                    onClick={() => handleStatusChange(order._id, 'processing')}
                    disabled={order.status === 'processing'}
                  >
                    <FaShippingFast /> Processing
                  </button>
                  <button
                    className="btn-status delivered"
                    onClick={() => handleStatusChange(order._id, 'delivered')}
                    disabled={order.status === 'delivered'}
                  >
                    <FaCheckCircle /> Delivered
                  </button>
                </div>
                <button
                  className="btn-delete-order"
                  onClick={() => handleDelete(order._id)}
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;
