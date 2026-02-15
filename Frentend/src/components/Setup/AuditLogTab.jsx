import React, { useState, useEffect } from 'react';
import './AuditLogTab.css';

const AuditLogTab = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    action: '',
    user: '',
    module: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/audit-logs', {
        credentials: 'include'
      });
      const data = await response.json();
      setAuditLogs(data.data || []);
    } catch (error) {
      console.error('Error fetching audit logs:', error);
    }
    setLoading(false);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredLogs = auditLogs.filter(log => {
    if (filters.action && log.action !== filters.action) return false;
    if (filters.user && !log.userId?.includes(filters.user)) return false;
    if (filters.module && log.module !== filters.module) return false;
    return true;
  });

  const getActionColor = (action) => {
    if (action.includes('CREATE') || action.includes('ADD')) return 'action-create';
    if (action.includes('DELETE') || action.includes('REMOVE')) return 'action-delete';
    if (action.includes('UPDATE') || action.includes('EDIT')) return 'action-update';
    if (action.includes('VIEW') || action.includes('GET')) return 'action-view';
    return 'action-other';
  };

  const getModuleIcon = (module) => {
    const icons = {
      'Users': 'person',
      'Assets': 'inventory_2',
      'Reports': 'bar_chart',
      'Settings': 'settings',
      'Repair': 'build',
      'Upgrade': 'upgrade'
    };
    return icons[module] || 'info';
  };

  if (loading) {
    return <div className="loading"><span className="spinner"></span> Loading...</div>;
  }

  return (
    <div className="audit-log-tab">
      <div className="setup-section">
        <div className="section-header">
          <h2>Audit Log</h2>
          <p className="section-desc">Track system activities and user actions</p>
        </div>

        {/* Statistics */}
        <div className="log-stats">
          <div className="stat-box">
            <span className="stat-number">{auditLogs.length}</span>
            <span className="stat-name">Total Events</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{[...new Set(auditLogs.map(l => l.userId))].length}</span>
            <span className="stat-name">Active Users</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{[...new Set(auditLogs.map(l => l.module))].length}</span>
            <span className="stat-name">Modules</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{[...new Set(auditLogs.map(l => l.action))].length}</span>
            <span className="stat-name">Actions</span>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-section">
          <h3>Filter Logs</h3>
          <div className="filter-grid">
            <div className="form-group">
              <label>Action</label>
              <input
                type="text"
                value={filters.action}
                onChange={(e) => handleFilterChange('action', e.target.value)}
                placeholder="e.g., CREATE, UPDATE, DELETE"
              />
            </div>

            <div className="form-group">
              <label>User</label>
              <input
                type="text"
                value={filters.user}
                onChange={(e) => handleFilterChange('user', e.target.value)}
                placeholder="Search by user..."
              />
            </div>

            <div className="form-group">
              <label>Module</label>
              <input
                type="text"
                value={filters.module}
                onChange={(e) => handleFilterChange('module', e.target.value)}
                placeholder="e.g., Users, Assets"
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <button
                className="btn btn-secondary"
                onClick={() => setFilters({ action: '', user: '', module: '', startDate: '', endDate: '' })}
              >
                <span className="material-icons">refresh</span>
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        {filteredLogs.length === 0 ? (
          <div className="empty-state">
            <span className="material-icons">history</span>
            <p>No audit logs found</p>
          </div>
        ) : (
          <div className="logs-timeline">
            {filteredLogs.map((log, idx) => (
              <div key={idx} className="log-entry">
                <div className="log-marker">
                  <span className={`action-badge ${getActionColor(log.action)}`}>
                    <span className="material-icons">{getModuleIcon(log.module)}</span>
                  </span>
                </div>

                <div className="log-content">
                  <div className="log-header">
                    <strong>{log.action}</strong>
                    <span className="log-module">{log.module}</span>
                    <span className="log-time">{new Date(log.createdAt).toLocaleString()}</span>
                  </div>

                  <div className="log-details">
                    <span className="log-user">
                      <span className="material-icons">person</span>
                      {log.userId}
                    </span>
                    {log.description && (
                      <span className="log-description">{log.description}</span>
                    )}
                  </div>

                  {log.changedFields && (
                    <div className="log-changes">
                      <span className="changes-label">Changes:</span>
                      <div className="changes-list">
                        {Object.entries(log.changedFields).map(([key, value]) => (
                          <span key={key} className="change-item">
                            {key}: {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="setup-section">
        <div className="section-header">
          <h3>Action Legend</h3>
        </div>

        <div className="legend-grid-2">
          <div className="legend-card">
            <span className="legend-badge action-create">
              <span className="material-icons">add</span>
            </span>
            <div>
              <strong>Create</strong>
              <p>New record created</p>
            </div>
          </div>

          <div className="legend-card">
            <span className="legend-badge action-update">
              <span className="material-icons">edit</span>
            </span>
            <div>
              <strong>Update</strong>
              <p>Record modified</p>
            </div>
          </div>

          <div className="legend-card">
            <span className="legend-badge action-delete">
              <span className="material-icons">delete</span>
            </span>
            <div>
              <strong>Delete</strong>
              <p>Record deleted</p>
            </div>
          </div>

          <div className="legend-card">
            <span className="legend-badge action-view">
              <span className="material-icons">visibility</span>
            </span>
            <div>
              <strong>View</strong>
              <p>Record accessed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditLogTab;
