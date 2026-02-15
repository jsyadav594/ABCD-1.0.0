import React, { useState } from 'react';
import './SystemSettingsTab.css';

const SystemSettingsTab = () => {
  const [settings, setSettings] = useState({
    // General Settings
    appName: 'IT Asset Management',
    appVersion: '1.0.0',
    language: 'en',
    timezone: 'Asia/Kolkata',

    // Security Settings
    passwordMinLength: 8,
    passwordRequireNumbers: true,
    passwordRequireSpecial: true,
    passwordExpiry: 90,
    twoFactorAuth: false,
    sessionTimeout: 30,

    // Email Settings
    emailNotifications: true,
    emailHost: 'smtp.gmail.com',
    emailPort: 587,
    emailFromAddress: 'noreply@itasset.com',

    // System Settings
    maintenanceMode: false,
    enableAuditLog: true,
    autoBackup: true,
    backupFrequency: 'daily'
  });

  const [formChanged, setFormChanged] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const handleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
    setFormChanged(true);
  };

  const handleSave = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
        credentials: 'include'
      });

      if (response.ok) {
        setSavedMessage('Settings saved successfully!');
        setFormChanged(false);
        setTimeout(() => setSavedMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  return (
    <div className="system-settings-tab">
      {savedMessage && (
        <div className="success-banner">
          <span className="material-icons">check_circle</span>
          <span>{savedMessage}</span>
        </div>
      )}

      <div className="settings-container">
        {/* General Settings */}
        <div className="setup-section">
          <div className="section-header">
            <h3>
              <span className="material-icons">info</span>
              General Settings
            </h3>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Application Name</label>
              <input
                type="text"
                value={settings.appName}
                onChange={(e) => handleChange('appName', e.target.value)}
                placeholder="Application name"
              />
            </div>

            <div className="form-group">
              <label>Version</label>
              <input
                type="text"
                value={settings.appVersion}
                disabled
                placeholder="Version"
              />
            </div>

            <div className="form-group">
              <label>Language</label>
              <select value={settings.language} onChange={(e) => handleChange('language', e.target.value)}>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </div>

            <div className="form-group">
              <label>Timezone</label>
              <select value={settings.timezone} onChange={(e) => handleChange('timezone', e.target.value)}>
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="setup-section">
          <div className="section-header">
            <h3>
              <span className="material-icons">security</span>
              Security Settings
            </h3>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Password Minimum Length</label>
              <input
                type="number"
                value={settings.passwordMinLength}
                onChange={(e) => handleChange('passwordMinLength', parseInt(e.target.value))}
                min="6"
                max="20"
              />
            </div>

            <div className="form-group">
              <label>Password Expiry (Days)</label>
              <input
                type="number"
                value={settings.passwordExpiry}
                onChange={(e) => handleChange('passwordExpiry', parseInt(e.target.value))}
                min="30"
                max="365"
              />
            </div>

            <div className="form-group">
              <label>Session Timeout (Minutes)</label>
              <input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => handleChange('sessionTimeout', parseInt(e.target.value))}
                min="5"
                max="480"
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.passwordRequireNumbers}
                  onChange={(e) => handleChange('passwordRequireNumbers', e.target.checked)}
                />
                <span>Require Numbers in Password</span>
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.passwordRequireSpecial}
                  onChange={(e) => handleChange('passwordRequireSpecial', e.target.checked)}
                />
                <span>Require Special Characters</span>
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.twoFactorAuth}
                  onChange={(e) => handleChange('twoFactorAuth', e.target.checked)}
                />
                <span>Enable Two-Factor Authentication</span>
              </label>
            </div>
          </div>
        </div>

        {/* Email Settings */}
        <div className="setup-section">
          <div className="section-header">
            <h3>
              <span className="material-icons">email</span>
              Email Settings
            </h3>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                />
                <span>Enable Email Notifications</span>
              </label>
            </div>

            <div className="form-group">
              <label>SMTP Host</label>
              <input
                type="text"
                value={settings.emailHost}
                onChange={(e) => handleChange('emailHost', e.target.value)}
                placeholder="smtp.gmail.com"
              />
            </div>

            <div className="form-group">
              <label>SMTP Port</label>
              <input
                type="number"
                value={settings.emailPort}
                onChange={(e) => handleChange('emailPort', parseInt(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label>From Email Address</label>
              <input
                type="email"
                value={settings.emailFromAddress}
                onChange={(e) => handleChange('emailFromAddress', e.target.value)}
                placeholder="noreply@example.com"
              />
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className="setup-section">
          <div className="section-header">
            <h3>
              <span className="material-icons">settings_applications</span>
              System Settings
            </h3>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleChange('maintenanceMode', e.target.checked)}
                />
                <span>Maintenance Mode</span>
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.enableAuditLog}
                  onChange={(e) => handleChange('enableAuditLog', e.target.checked)}
                />
                <span>Enable Audit Log</span>
              </label>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.autoBackup}
                  onChange={(e) => handleChange('autoBackup', e.target.checked)}
                />
                <span>Auto Backup</span>
              </label>
            </div>

            {settings.autoBackup && (
              <div className="form-group">
                <label>Backup Frequency</label>
                <select value={settings.backupFrequency} onChange={(e) => handleChange('backupFrequency', e.target.value)}>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="settings-footer">
        <button 
          className="btn btn-primary" 
          onClick={handleSave}
          disabled={!formChanged}
        >
          <span className="material-icons">save</span>
          Save Changes
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => window.location.reload()}
        >
          <span className="material-icons">refresh</span>
          Reset Form
        </button>
      </div>
    </div>
  );
};

export default SystemSettingsTab;
