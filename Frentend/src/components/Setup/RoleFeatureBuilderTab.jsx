import React, { useState, useEffect } from 'react';
import { PAGES_AND_FEATURES, getAllPages, getPageFeatures } from '../../utils/featureConfig';
import './RoleFeatureBuilderTab.css';

const RoleFeatureBuilderTab = () => {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState('Users');
  const [showNewRoleModal, setShowNewRoleModal] = useState(false);

  const [roleFeatures, setRoleFeatures] = useState({});
  const [newRole, setNewRole] = useState({
    name: '',
    code: '',
    level: '1',
    description: ''
  });

  const pages = getAllPages();

  useEffect(() => {
    fetchRoles();
  }, []);

  useEffect(() => {
    if (selectedRole) {
      fetchRoleFeatures(selectedRole._id);
    }
  }, [selectedRole]);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/test/roles', {
        credentials: 'include'
      });
      const data = await response.json();
      setRoles(data.data || []);
      if (data.data?.length > 0) {
        setSelectedRole(data.data[0]);
      }
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
    setLoading(false);
  };

  const fetchRoleFeatures = async (roleId) => {
    try {
      const response = await fetch(`http://localhost:4000/api/role-features/${roleId}`, {
        credentials: 'include'
      });
      const data = await response.json();
      
      // Initialize features structure
      const features = {};
      pages.forEach(p => {
        features[p.page] = { features: [], fullAccess: false };
      });

      // Populate with fetched data
      if (data.data?.features?.length > 0) {
        data.data.features.forEach(rf => {
          features[rf.page] = {
            features: rf.features || [],
            fullAccess: rf.fullAccess || false
          };
        });
      }

      setRoleFeatures(features);
    } catch (error) {
      console.error('Error fetching role features:', error);
      // Initialize with default empty structure
      const features = {};
      pages.forEach(p => {
        features[p.page] = { features: [], fullAccess: false };
      });
      setRoleFeatures(features);
    }
  };

  const handleFeatureToggle = (page, featureCode) => {
    setRoleFeatures(prev => ({
      ...prev,
      [page]: {
        ...prev[page],
        features: prev[page].features.map(f =>
          f.code === featureCode ? { ...f, enabled: !f.enabled } : f
        ),
        // If any feature is disabled, fullAccess should be false
        fullAccess: false
      }
    }));
  };

  const handleFullAccessToggle = (page) => {
    setRoleFeatures(prev => ({
      ...prev,
      [page]: {
        ...prev[page],
        fullAccess: !prev[page].fullAccess
      }
    }));
  };

  const handleInitializePageFeatures = (page) => {
    const pageFeatures = getPageFeatures(page);
    setRoleFeatures(prev => ({
      ...prev,
      [page]: {
        features: pageFeatures.map(f => ({
          ...f,
          enabled: true
        })),
        fullAccess: false
      }
    }));
  };

  const handleSaveFeatures = async () => {
    if (!selectedRole) return;

    setSaving(true);
    try {
      // Prepare features config for all pages
      const featuresConfig = pages.map(p => ({
        page: p.page,
        features: roleFeatures[p.page]?.features || [],
        fullAccess: roleFeatures[p.page]?.fullAccess || false
      }));

      const response = await fetch(
        `http://localhost:4000/api/role-features/${selectedRole._id}/bulk`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ featuresConfig }),
          credentials: 'include'
        }
      );

      if (response.ok) {
        alert('Role features saved successfully!');
        fetchRoleFeatures(selectedRole._id);
      }
    } catch (error) {
      console.error('Error saving features:', error);
      alert('Error saving features');
    }
    setSaving(false);
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:4000/api/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRole),
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        setRoles([...roles, data.data]);
        setSelectedRole(data.data);
        setNewRole({ name: '', code: '', level: '1', description: '' });
        setShowNewRoleModal(false);
        
        // Initialize features for new role
        const features = {};
        pages.forEach(p => {
          features[p.page] = { features: [], fullAccess: false };
        });
        setRoleFeatures(features);
      }
    } catch (error) {
      console.error('Error creating role:', error);
      alert('Error creating role');
    }
  };

  if (loading) {
    return <div className="loading"><span className="spinner"></span> Loading...</div>;
  }

  const pageFeatures = getPageFeatures(currentPage);
  const currentPageFeatures = roleFeatures[currentPage]?.features || [];
  const isFullAccess = roleFeatures[currentPage]?.fullAccess || false;

  return (
    <div className="role-feature-builder-tab">
      <div className="builder-container">
        {/* Left Panel - Roles List */}
        <div className="builder-sidebar">
          <div className="sidebar-header">
            <h3>Roles</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setShowNewRoleModal(true)}>
              <span className="material-icons">add</span>
              New Role
            </button>
          </div>

          <div className="roles-list">
            {roles.length === 0 ? (
              <p className="no-data">No roles found</p>
            ) : (
              roles.map(role => (
                <button
                  key={role._id}
                  className={`role-item ${selectedRole?._id === role._id ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role)}
                >
                  <div className="role-item-content">
                    <strong>{role.name}</strong>
                    <small>{role.code}</small>
                  </div>
                  <span className="role-level">L{role.level}</span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Panel - Feature Builder */}
        {selectedRole ? (
          <div className="builder-main">
            {/* Role Info */}
            <div className="role-info-header">
              <div>
                <h2>{selectedRole.name}</h2>
                <p className="role-desc">{selectedRole.description}</p>
              </div>
              <span className="role-level-badge">Level {selectedRole.level}</span>
            </div>

            {/* Page Tabs */}
            <div className="page-tabs">
              {pages.map(page => (
                <button
                  key={page.page}
                  className={`page-tab ${currentPage === page.page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page.page)}
                >
                  <span className="material-icons">{page.icon}</span>
                  <span>{page.label}</span>
                  {currentPageFeatures.length > 0 && (
                    <span className="feature-count">{currentPageFeatures.filter(f => f.enabled).length}/{page.featureCount}</span>
                  )}
                </button>
              ))}
            </div>

            {/* Features Configuration */}
            <div className="features-config">
              <div className="config-header">
                <div>
                  <h3 className="page-name">{PAGES_AND_FEATURES[currentPage]?.label}</h3>
                  <p className="page-desc">Select which features this role can access</p>
                </div>

                <div className="config-actions">
                  <label className="full-access-toggle">
                    <input
                      type="checkbox"
                      checked={isFullAccess}
                      onChange={() => handleFullAccessToggle(currentPage)}
                    />
                    <span className="toggle-label">Full Access</span>
                  </label>

                  {currentPageFeatures.length === 0 && (
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleInitializePageFeatures(currentPage)}
                    >
                      <span className="material-icons">done_all</span>
                      Enable All
                    </button>
                  )}
                </div>
              </div>

              {isFullAccess ? (
                <div className="full-access-message">
                  <span className="material-icons">check_circle</span>
                  <p>This role has <strong>full access</strong> to all features on this page</p>
                </div>
              ) : (
                <div className="features-grid">
                  {pageFeatures.map(feature => {
                    const isEnabled = currentPageFeatures.find(f => f.code === feature.code)?.enabled || false;
                    return (
                      <label key={feature.code} className="feature-checkbox">
                        <input
                          type="checkbox"
                          checked={isEnabled}
                          onChange={() => handleFeatureToggle(currentPage, feature.code)}
                        />
                        <span className="checkbox-custom"></span>
                        <div className="feature-info">
                          <strong>{feature.name}</strong>
                          <small>{feature.description}</small>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="builder-footer">
              <button
                className="btn btn-primary"
                onClick={handleSaveFeatures}
                disabled={saving}
              >
                <span className="material-icons">{saving ? 'hourglass_empty' : 'save'}</span>
                {saving ? 'Saving...' : 'Save All Features'}
              </button>
              <p className="save-info">Changes are saved for all pages at once</p>
            </div>
          </div>
        ) : (
          <div className="builder-main empty">
            <p>Select a role to configure features</p>
          </div>
        )}
      </div>

      {/* Create Role Modal */}
      {showNewRoleModal && (
        <div className="modal-overlay" onClick={() => setShowNewRoleModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Role</h3>
              <button className="modal-close" onClick={() => setShowNewRoleModal(false)}>×</button>
            </div>

            <form onSubmit={handleCreateRole}>
              <div className="form-group">
                <label>Role Name *</label>
                <input
                  type="text"
                  value={newRole.name}
                  onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                  placeholder="e.g., Asset Manager"
                  required
                />
              </div>

              <div className="form-group">
                <label>Role Code *</label>
                <input
                  type="text"
                  value={newRole.code}
                  onChange={(e) => setNewRole({ ...newRole, code: e.target.value.toUpperCase() })}
                  placeholder="e.g., ROLE_ASSET_MANAGER"
                  required
                />
              </div>

              <div className="form-group">
                <label>Level (1-5) *</label>
                <select
                  value={newRole.level}
                  onChange={(e) => setNewRole({ ...newRole, level: e.target.value })}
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
                  value={newRole.description}
                  onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                  placeholder="What is this role for?"
                  rows="3"
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowNewRoleModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleFeatureBuilderTab;
