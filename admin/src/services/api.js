import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || '/api';

// Products API
export const getProducts = () => axios.get(`${API_URL}/products`);
export const createProduct = (data) => axios.post(`${API_URL}/products`, data);
export const updateProduct = (id, data) => axios.put(`${API_URL}/products/${id}`, data);
export const deleteProduct = (id) => axios.delete(`${API_URL}/products/${id}`);

// Orders API
export const getOrders = () => axios.get(`${API_URL}/orders`);
export const updateOrderStatus = (id, status) => axios.put(`${API_URL}/orders/${id}`, { status });
export const deleteOrder = (id) => axios.delete(`${API_URL}/orders/${id}`);

// Users API (if needed)
export const getUsers = () => axios.get(`${API_URL}/users`);
export const deleteUser = (id) => axios.delete(`${API_URL}/users/${id}`);
