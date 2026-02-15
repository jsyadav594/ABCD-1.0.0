import React, { useState, useEffect } from 'react';
import './Setup.css';
import RoleFeatureBuilderTab from '../components/Setup/RoleFeatureBuilderTab';
import RolePermissionTab from '../components/Setup/RolePermissionTab';
import UserAccessTab from '../components/Setup/UserAccessTab';
import ModuleConfigTab from '../components/Setup/ModuleConfigTab';
import SystemSettingsTab from '../components/Setup/SystemSettingsTab';
import AuditLogTab from '../components/Setup/AuditLogTab';

const Setup = () => {
  const [activeTab, setActiveTab] = useState('role-feature-builder');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const tabs = [
    { id: 'role-feature-builder', label: 'Role Feature Builder', icon: 'auto_awesome' },
    { id: 'role-permission', label: 'Role & Permissions', icon: 'admin_panel_settings' },
    { id: 'user-access', label: 'User Access Control', icon: 'person_lock' },
    { id: 'module-config', label: 'Module Configuration', icon: 'tune' },
    { id: 'system-settings', label: 'System Settings', icon: 'settings' },
    { id: 'audit-log', label: 'Audit Log', icon: 'history' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'role-feature-builder':
        return <RoleFeatureBuilderTab />;
      case 'role-permission':
        return <RolePermissionTab />;
      case 'user-access':
        return <UserAccessTab />;
      case 'module-config':
        return <ModuleConfigTab />;
      case 'system-settings':
        return <SystemSettingsTab />;
      case 'audit-log':
        return <AuditLogTab />;
      default:
        return null;
    }
  };

  return (
    <div className="setup-page">
      <div className="setup-header">
        <h1>
          <span className="material-icons">settings</span>
          Application Setup & Configuration
        </h1>
        <p>Manage application settings, permissions, user access, and module configuration</p>
      </div>

      <div className="setup-container">
        {/* Tab Navigation */}
        <div className="setup-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="material-icons">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <span className="material-icons">error</span>
            <span>{error}</span>
            <button onClick={() => setError('')} className="close-btn">×</button>
          </div>
        )}

        {/* Tab Content */}
        <div className="setup-content">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Setup;
