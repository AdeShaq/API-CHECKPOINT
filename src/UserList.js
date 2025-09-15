import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch users');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="user-list-container">
      <h1 className="title">User List</h1>
      <div className="users-grid">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h3 className="user-name">{user.name}</h3>
              <span className="user-username">@{user.username}</span>
            </div>
            <div className="user-details">
              <div className="detail-item">
                <span className="label">Email:</span>
                <span className="value">{user.email}</span>
              </div>
              <div className="detail-item">
                <span className="label">Phone:</span>
                <span className="value">{user.phone}</span>
              </div>
              <div className="detail-item">
                <span className="label">Website:</span>
                <span className="value">{user.website}</span>
              </div>
              <div className="detail-item">
                <span className="label">Company:</span>
                <span className="value">{user.company.name}</span>
              </div>
              <div className="detail-item">
                <span className="label">Address:</span>
                <span className="value">
                  {user.address.street}, {user.address.suite}, {user.address.city}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;