import React, { useState, useEffect } from 'react';
import './ModuleConfigTab.css';

const ModuleConfigTab = () => {
  const [modules, setModules] = useState([
    {
      id: 'users',
      name: 'Users',
      description: 'User management system',
      icon: 'person',
      enabled: true,
      features: [
        { name: 'View Users', enabled: true },
        { name: 'Add User', enabled: true },
        { name: 'Edit User', enabled: true },
        { name: 'Delete User', enabled: false }
      ]
    },
    {
      id: 'inventory',
      name: 'Inventory',
      description: 'IT assets inventory management',
      icon: 'inventory_2',
      enabled: true,
      features: [
        { name: 'View Assets', enabled: true },
        { name: 'Add Asset', enabled: true },
        { name: 'Edit Asset', enabled: true },
        { name: 'Export Data', enabled: true }
      ]
    },
    {
      id: 'repair',
      name: 'Repair',
      description: 'Asset repair tracking',
      icon: 'build',
      enabled: true,
      features: [
        { name: 'View Repairs', enabled: true },
        { name: 'Create Repair', enabled: true },
        { name: 'Track Status', enabled: true }
      ]
    },
    {
      id: 'reports',
      name: 'Reports',
      description: 'System reports and analytics',
      icon: 'bar_chart',
      enabled: true,
      features: [
        { name: 'View Reports', enabled: true },
        { name: 'Export Reports', enabled: true },
        { name: 'Schedule Reports', enabled: false }
      ]
    },
    {
      id: 'upgrade',
      name: 'Upgrade',
      description: 'Asset upgrade management',
      icon: 'upgrade',
      enabled: true,
      features: [
        { name: 'View Upgrades', enabled: true },
        { name: 'Plan Upgrade', enabled: true }
      ]
    },
    {
      id: 'setup',
      name: 'Setup',
      description: 'System configuration and setup',
      icon: 'settings',
      enabled: true,
      features: [
        { name: 'Role Management', enabled: true },
        { name: 'User Access', enabled: true },
        { name: 'Module Config', enabled: true },
        { name: 'System Settings', enabled: true }
      ]
    }
  ]);

  const handleToggleModule = (moduleId) => {
    setModules(modules.map(m =>
      m.id === moduleId ? { ...m, enabled: !m.enabled } : m
    ));
  };

  const handleToggleFeature = (moduleId, featureIndex) => {
    setModules(modules.map(m =>
      m.id === moduleId
        ? {
          ...m,
          features: m.features.map((f, idx) =>
            idx === featureIndex ? { ...f, enabled: !f.enabled } : f
          )
        }
        : m
    ));
  };

  const handleSaveConfig = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/settings/modules', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ modules }),
        credentials: 'include'
      });

      if (response.ok) {
        alert('Module configuration saved successfully!');
      }
    } catch (error) {
      console.error('Error saving configuration:', error);
      alert('Error saving configuration');
    }
  };

  const enabledCount = modules.filter(m => m.enabled).length;
  const totalFeatures = modules.reduce((acc, m) => acc + m.features.length, 0);
  const enabledFeatures = modules.reduce((acc, m) => acc + m.features.filter(f => f.enabled).length, 0);

  return (
    <div className="module-config-tab">
      <div className="setup-section">
        <div className="section-header">
          <h2>Module Configuration</h2>
          <button className="btn btn-primary" onClick={handleSaveConfig}>
            <span className="material-icons">save</span>
            Save Configuration
          </button>
        </div>

        {/* Overview */}
        <div className="config-overview">
          <div className="overview-item">
            <span className="overview-icon">📦</span>
            <div>
              <strong>{enabledCount}/{modules.length}</strong>
              <span>Modules Enabled</span>
            </div>
          </div>
          <div className="overview-item">
            <span className="overview-icon">⚙️</span>
            <div>
              <strong>{enabledFeatures}/{totalFeatures}</strong>
              <span>Features Enabled</span>
            </div>
          </div>
        </div>

        {/* Modules List */}
        <div className="modules-grid">
          {modules.map(module => (
            <div key={module.id} className={`module-card ${module.enabled ? 'enabled' : 'disabled'}`}>
              <div className="module-header">
                <span className="material-icons">{module.icon}</span>
                <div className="module-info">
                  <h3>{module.name}</h3>
                  <p>{module.description}</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={module.enabled}
                    onChange={() => handleToggleModule(module.id)}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              {module.enabled && (
                <div className="module-features">
                  <h4>Features:</h4>
                  <div className="features-list">
                    {module.features.map((feature, idx) => (
                      <label key={idx} className="feature-item">
                        <input
                          type="checkbox"
                          checked={feature.enabled}
                          onChange={() => handleToggleFeature(module.id, idx)}
                        />
                        <span className="feature-name">{feature.name}</span>
                        <span className={`feature-status ${feature.enabled ? 'enabled' : 'disabled'}`}>
                          {feature.enabled ? '✓' : '✗'}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Configuration Tips */}
      <div className="setup-section">
        <div className="section-header">
          <h3>Configuration Tips</h3>
        </div>
        <div className="tips-container">
          <div className="tip-item">
            <span className="tip-icon">💡</span>
            <div>
              <strong>Enable/Disable Modules:</strong>
              <p>Toggle modules to hide them from the menu and restrict access completely.</p>
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-icon">⚡</span>
            <div>
              <strong>Fine-tune Features:</strong>
              <p>Within each module, you can enable/disable specific features for granular control.</p>
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-icon">🔒</span>
            <div>
              <strong>Combine with Roles:</strong>
              <p>Use Role & Permissions tab to further restrict feature access by role.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleConfigTab;
