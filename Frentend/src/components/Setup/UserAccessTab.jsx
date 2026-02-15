import React, { useState, useEffect } from 'react';
import './UserAccessTab.css';

const UserAccessTab = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/users', {
        credentials: 'include'
      });
      const data = await response.json();
      setUsers(data.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
    setLoading(false);
  };

  const handleToggleLogin = async (userId, currentStatus) => {
    try {
      const response = await fetch(`http://localhost:4000/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ canLogin: !currentStatus }),
        credentials: 'include'
      });

      if (response.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleToggleActive = async (userId, currentStatus) => {
    try {
      const response = await fetch(`http://localhost:4000/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentStatus }),
        credentials: 'include'
      });

      if (response.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleToggleBlock = async (userId, currentStatus) => {
    try {
      const response = await fetch(`http://localhost:4000/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBlocked: !currentStatus }),
        credentials: 'include'
      });

      if (response.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const filteredUsers = users.filter(user => {
    if (filter === 'active') return user.isActive;
    if (filter === 'inactive') return !user.isActive;
    if (filter === 'blocked') return user.isBlocked;
    if (filter === 'canLogin') return user.canLogin;
    return true;
  });

  if (loading) {
    return <div className="loading"><span className="spinner"></span> Loading...</div>;
  }

  return (
    <div className="user-access-tab">
      <div className="setup-section">
        <div className="section-header">
          <h2>User Access Control</h2>
          <p className="section-desc">Manage who can login and access the system</p>
        </div>

        {/* Quick Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{users.filter(u => u.canLogin).length}</span>
            <span className="stat-label">Can Login</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{users.filter(u => u.isActive).length}</span>
            <span className="stat-label">Active Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{users.filter(u => u.isBlocked).length}</span>
            <span className="stat-label">Blocked Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{users.length}</span>
            <span className="stat-label">Total Users</span>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Users
          </button>
          <button
            className={`filter-btn ${filter === 'canLogin' ? 'active' : ''}`}
            onClick={() => setFilter('canLogin')}
          >
            Can Login
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'blocked' ? 'active' : ''}`}
            onClick={() => setFilter('blocked')}
          >
            Blocked
          </button>
        </div>

        {/* Users Table */}
        <table className="setup-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Can Login</th>
              <th>Active</th>
              <th>Blocked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map(user => (
                <tr key={user._id}>
                  <td><strong>{user.name}</strong></td>
                  <td>{user.email}</td>
                  <td><span className="badge badge-info">{user.role}</span></td>
                  <td>
                    <span className={`badge ${user.canLogin ? 'badge-success' : 'badge-danger'}`}>
                      {user.canLogin ? '✓ Yes' : '✗ No'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${user.isActive ? 'badge-success' : 'badge-danger'}`}>
                      {user.isActive ? '✓ Active' : '✗ Inactive'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${user.isBlocked ? 'badge-danger' : 'badge-success'}`}>
                      {user.isBlocked ? '🔒 Blocked' : '✓ Normal'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => handleToggleLogin(user._id, user.canLogin)}
                      title={user.canLogin ? 'Disable login' : 'Enable login'}
                    >
                      <span className="material-icons">login</span>
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => handleToggleActive(user._id, user.isActive)}
                      title={user.isActive ? 'Deactivate' : 'Activate'}
                    >
                      <span className="material-icons">{user.isActive ? 'visibility_off' : 'visibility'}</span>
                    </button>
                    <button
                      className={`btn btn-sm ${user.isBlocked ? 'btn-success' : 'btn-danger'}`}
                      onClick={() => handleToggleBlock(user._id, user.isBlocked)}
                      title={user.isBlocked ? 'Unblock user' : 'Block user'}
                    >
                      <span className="material-icons">{user.isBlocked ? 'lock_open' : 'lock'}</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="setup-section">
        <div className="section-header">
          <h3>Access Control Legend</h3>
        </div>
        <div className="legend-grid">
          <div className="legend-item">
            <span className="material-icons">login</span>
            <div>
              <strong>Can Login</strong>
              <p>User can login to the system</p>
            </div>
          </div>
          <div className="legend-item">
            <span className="material-icons">visibility</span>
            <div>
              <strong>Active</strong>
              <p>User is active in the system</p>
            </div>
          </div>
          <div className="legend-item">
            <span className="material-icons">lock</span>
            <div>
              <strong>Blocked</strong>
              <p>User access is blocked/restricted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAccessTab;
