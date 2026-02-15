import React, { useState, useEffect } from 'react';
import './RolePermissionTab.css';

const RolePermissionTab = () => {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    level: '1',
    permissions: []
  });

  const [permissionFilters, setPermissionFilters] = useState({
    module: '',
    category: ''
  });

  useEffect(() => {
    fetchRolesAndPermissions();
  }, []);

  const fetchRolesAndPermissions = async () => {
    setLoading(true);
    try {
      const rolesRes = await fetch('http://localhost:4000/api/test/roles', {
        credentials: 'include'
      });
      const rolesData = await rolesRes.json();
      setRoles(rolesData.data || []);

      const permRes = await fetch('http://localhost:4000/api/test/permissions', {
        credentials: 'include'
      });
      const permData = await permRes.json();
      setPermissions(permData.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      code: role.code,
      description: role.description,
      level: role.level,
      permissions: role.permissions || []
    });
    setShowRoleModal(true);
  };

  const handleAddRole = () => {
    setSelectedRole(null);
    setFormData({
      name: '',
      code: '',
      description: '',
      level: '1',
      permissions: []
    });
    setShowRoleModal(true);
  };

  const handleSaveRole = async (e) => {
    e.preventDefault();
    try {
      const method = selectedRole ? 'PUT' : 'POST';
      const url = selectedRole
        ? `http://localhost:4000/api/roles/${selectedRole._id}`
        : 'http://localhost:4000/api/roles';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });

      if (response.ok) {
        setShowRoleModal(false);
        fetchRolesAndPermissions();
      }
    } catch (error) {
      console.error('Error saving role:', error);
    }
  };

  const handleDeleteRole = async (roleId) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      try {
        const response = await fetch(`http://localhost:4000/api/roles/${roleId}`, {
          method: 'DELETE',
          credentials: 'include'
        });

        if (response.ok) {
          fetchRolesAndPermissions();
        }
      } catch (error) {
        console.error('Error deleting role:', error);
      }
    }
  };

  const togglePermission = (permissionCode) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionCode)
        ? prev.permissions.filter(p => p !== permissionCode)
        : [...prev.permissions, permissionCode]
    }));
  };

  const getModules = () => {
    return [...new Set(permissions.map(p => p.module))];
  };

  const getCategories = () => {
    return [...new Set(permissions.map(p => p.category))];
  };

  const filteredPermissions = permissions.filter(p => {
    if (permissionFilters.module && p.module !== permissionFilters.module) return false;
    if (permissionFilters.category && p.category !== permissionFilters.category) return false;
    return true;
  });

  if (loading) {
    return <div className="loading"><span className="spinner"></span> Loading...</div>;
  }

  return (
    <div className="role-permission-tab">
      {/* Roles Section */}
      <div className="setup-section">
        <div className="section-header">
          <h2>Manage Roles</h2>
          <button className="btn btn-primary" onClick={handleAddRole}>
            <span className="material-icons">add</span>
            New Role
          </button>
        </div>

        <div className="roles-list">
          {roles.length === 0 ? (
            <p className="empty-state">No roles found. Create your first role.</p>
          ) : (
            <div className="grid-2">
              {roles.map(role => (
                <div key={role._id} className="role-card">
                  <div className="role-card-header">
                    <h3>{role.name}</h3>
                    <span className="role-code">{role.code}</span>
                  </div>
                  <p className="role-description">{role.description}</p>
                  <div className="role-meta">
                    <span className="badge badge-info">Level: {role.level}</span>
                    <span className="badge badge-success">{role.permissions?.length || 0} Permissions</span>
                  </div>
                  <div className="role-actions">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEditRole(role)}
                    >
                      <span className="material-icons">edit</span>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteRole(role._id)}
                    >
                      <span className="material-icons">delete</span>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Role Modal */}
      {showRoleModal && (
        <div className="modal-overlay" onClick={() => setShowRoleModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedRole ? 'Edit Role' : 'Create New Role'}</h3>
              <button className="modal-close" onClick={() => setShowRoleModal(false)}>×</button>
            </div>

            <form onSubmit={handleSaveRole}>
              <div className="form-group">
                <label>Role Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Branch Manager"
                  required
                />
              </div>

              <div className="form-group">
                <label>Role Code *</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="e.g., ROLE_BRANCH_MANAGER"
                  required
                />
              </div>

              <div className="form-group">
                <label>Level (1-5) *</label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                >
                  <option value="1">1 - Regular User</option>
                  <option value="2">2 - Branch Admin</option>
                  <option value="3">3 - Admin</option>
                  <option value="4">4 - Super Admin</option>
                  <option value="5">5 - Enterprise Admin</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what this role does..."
                  rows="3"
                />
              </div>

              {/* Permission Selection */}
              <div className="form-group">
                <label>Assign Permissions</label>
                <div className="permission-filters">
                  <select
                    value={permissionFilters.module}
                    onChange={(e) => setPermissionFilters({ ...permissionFilters, module: e.target.value })}
                  >
                    <option value="">All Modules</option>
                    {getModules().map(mod => (
                      <option key={mod} value={mod}>{mod}</option>
                    ))}
                  </select>
                  <select
                    value={permissionFilters.category}
                    onChange={(e) => setPermissionFilters({ ...permissionFilters, category: e.target.value })}
                  >
                    <option value="">All Categories</option>
                    {getCategories().map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="permissions-grid">
                  {filteredPermissions.map(perm => (
                    <label key={perm._id} className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(perm.code)}
                        onChange={() => togglePermission(perm.code)}
                      />
                      <span className="checkbox-custom"></span>
                      <div className="permission-info">
                        <strong>{perm.name}</strong>
                        <small>{perm.description}</small>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowRoleModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {selectedRole ? 'Update Role' : 'Create Role'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Permissions Reference Table */}
      <div className="setup-section">
        <div className="section-header">
          <h2>All Available Permissions</h2>
        </div>

        <table className="setup-table">
          <thead>
            <tr>
              <th>Permission Name</th>
              <th>Code</th>
              <th>Module</th>
              <th>Category</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map(perm => (
              <tr key={perm._id}>
                <td><strong>{perm.name}</strong></td>
                <td><code>{perm.code}</code></td>
                <td><span className="badge badge-info">{perm.module}</span></td>
                <td><span className="badge badge-success">{perm.category}</span></td>
                <td>{perm.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RolePermissionTab;
