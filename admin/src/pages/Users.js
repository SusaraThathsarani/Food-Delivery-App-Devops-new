import React, { useState, useEffect } from 'react';
import { FaTrash, FaUser, FaEnvelope, FaCalendar } from 'react-icons/fa';
import { getUsers, deleteUser } from '../services/api';
import './Users.css';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      // If users endpoint doesn't exist, show empty state
      setUsers([]);
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
        alert('User deleted successfully!');
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user');
      }
    }
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h1>Users Management</h1>
      </div>

      <div className="users-grid">
        {users.length === 0 ? (
          <div className="no-users">
            <FaUser className="no-users-icon" />
            <p>No users found or users endpoint not configured</p>
          </div>
        ) : (
          users.map(user => (
            <div key={user._id} className="user-card">
              <div className="user-avatar">
                <FaUser />
              </div>
              <div className="user-info">
                <h3>{user.username || user.name || 'Unknown'}</h3>
                <p className="user-email">
                  <FaEnvelope /> {user.email || 'N/A'}
                </p>
                {user.createdAt && (
                  <p className="user-date">
                    <FaCalendar /> Joined: {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                )}
              </div>
              <div className="user-actions">
                <button
                  className="btn-delete-user"
                  onClick={() => handleDelete(user._id)}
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

export default Users;
