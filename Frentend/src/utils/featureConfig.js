/**
 * Complete list of pages and their features
 * This defines what buttons/features can be configured per role
 */

export const PAGES_AND_FEATURES = {
  Users: {
    label: 'Users Management',
    icon: 'person',
    features: [
      { name: 'View Users', code: 'VIEW_LIST', description: 'See list of all users' },
      { name: 'Add User', code: 'CREATE_NEW', description: 'Create new user' },
      { name: 'Edit User', code: 'EDIT_ITEM', description: 'Modify user details' },
      { name: 'Delete User', code: 'DELETE_ITEM', description: 'Remove user from system' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View user profile' },
      { name: 'Assign Role', code: 'ASSIGN_ROLE', description: 'Change user role' },
      { name: 'Export Data', code: 'EXPORT_DATA', description: 'Export users to file' },
      { name: 'Import Data', code: 'IMPORT_DATA', description: 'Bulk import users' },
      { name: 'Change Password', code: 'CHANGE_PASSWORD', description: 'Reset user password' }
    ]
  },

  Inventory: {
    label: 'Inventory (Assets)',
    icon: 'inventory_2',
    features: [
      { name: 'View Assets', code: 'VIEW_LIST', description: 'See all inventory items' },
      { name: 'Add Asset', code: 'CREATE_NEW', description: 'Add new asset' },
      { name: 'Edit Asset', code: 'EDIT_ITEM', description: 'Modify asset details' },
      { name: 'Delete Asset', code: 'DELETE_ITEM', description: 'Remove asset' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View full asset information' },
      { name: 'Assign Asset', code: 'ASSIGN_ITEM', description: 'Assign to user' },
      { name: 'Update Status', code: 'UPDATE_STATUS', description: 'Change asset status' },
      { name: 'Export Data', code: 'EXPORT_DATA', description: 'Export to file' }
    ]
  },

  Accessory: {
    label: 'Accessories',
    icon: 'devices_other',
    features: [
      { name: 'View Accessories', code: 'VIEW_LIST', description: 'See all accessories' },
      { name: 'Add Accessory', code: 'CREATE_NEW', description: 'Add new accessory' },
      { name: 'Edit Accessory', code: 'EDIT_ITEM', description: 'Modify accessory details' },
      { name: 'Delete Accessory', code: 'DELETE_ITEM', description: 'Remove accessory' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View accessory information' },
      { name: 'Update Stock', code: 'UPDATE_STOCK', description: 'Manage stock quantity' }
    ]
  },

  Peripheral: {
    label: 'Peripherals',
    icon: 'keyboard',
    features: [
      { name: 'View Peripherals', code: 'VIEW_LIST', description: 'See all peripherals' },
      { name: 'Add Peripheral', code: 'CREATE_NEW', description: 'Add new peripheral' },
      { name: 'Edit Peripheral', code: 'EDIT_ITEM', description: 'Modify peripheral details' },
      { name: 'Delete Peripheral', code: 'DELETE_ITEM', description: 'Remove peripheral' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View peripheral information' },
      { name: 'Assign', code: 'ASSIGN_ITEM', description: 'Assign to user' }
    ]
  },

  IssueItem: {
    label: 'Issue To User',
    icon: 'assignment_ind',
    features: [
      { name: 'View Issues', code: 'VIEW_LIST', description: 'See issued items' },
      { name: 'Issue Item', code: 'CREATE_NEW', description: 'Issue item to user' },
      { name: 'Edit Issue', code: 'EDIT_ITEM', description: 'Modify issue details' },
      { name: 'Return Item', code: 'DELETE_ITEM', description: 'Mark item as returned' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View issue information' },
      { name: 'Print Slip', code: 'PRINT', description: 'Print issue slip' }
    ]
  },

  Repair: {
    label: 'Repair Management',
    icon: 'build',
    features: [
      { name: 'View Repairs', code: 'VIEW_LIST', description: 'See repair requests' },
      { name: 'Create Repair', code: 'CREATE_NEW', description: 'Create repair ticket' },
      { name: 'Edit Repair', code: 'EDIT_ITEM', description: 'Modify repair details' },
      { name: 'Close Repair', code: 'CLOSE_ITEM', description: 'Mark as completed' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View repair information' },
      { name: 'Assign Technician', code: 'ASSIGN_ITEM', description: 'Assign to technician' },
      { name: 'Track Status', code: 'UPDATE_STATUS', description: 'Update repair status' }
    ]
  },

  Upgrade: {
    label: 'Upgrade Management',
    icon: 'upgrade',
    features: [
      { name: 'View Upgrades', code: 'VIEW_LIST', description: 'See upgrades' },
      { name: 'Plan Upgrade', code: 'CREATE_NEW', description: 'Create upgrade plan' },
      { name: 'Edit Upgrade', code: 'EDIT_ITEM', description: 'Modify upgrade details' },
      { name: 'Complete Upgrade', code: 'CLOSE_ITEM', description: 'Mark as completed' },
      { name: 'View Details', code: 'VIEW_DETAIL', description: 'View upgrade information' },
      { name: 'Assign Resource', code: 'ASSIGN_ITEM', description: 'Allocate resources' }
    ]
  },

  Report: {
    label: 'Reports & Analytics',
    icon: 'bar_chart',
    features: [
      { name: 'View Reports', code: 'VIEW_LIST', description: 'See available reports' },
      { name: 'Asset Report', code: 'VIEW_REPORT', description: 'View asset reports' },
      { name: 'User Report', code: 'VIEW_REPORT', description: 'View user reports' },
      { name: 'Repair Report', code: 'VIEW_REPORT', description: 'View repair reports' },
      { name: 'Export Report', code: 'EXPORT_DATA', description: 'Export to file' },
      { name: 'Schedule Report', code: 'CREATE_NEW', description: 'Schedule automated report' },
      { name: 'View Analytics', code: 'VIEW_ANALYTICS', description: 'See system analytics' }
    ]
  },

  Setup: {
    label: 'Setup & Configuration',
    icon: 'settings',
    features: [
      { name: 'View Roles', code: 'VIEW_LIST', description: 'See all roles' },
      { name: 'Create Role', code: 'CREATE_NEW', description: 'Create new role' },
      { name: 'Edit Role', code: 'EDIT_ITEM', description: 'Modify role details' },
      { name: 'Delete Role', code: 'DELETE_ITEM', description: 'Remove role' },
      { name: 'Configure Permissions', code: 'CONFIGURE_PERMISSIONS', description: 'Set role permissions' },
      { name: 'User Access Control', code: 'USER_ACCESS', description: 'Manage user access' },
      { name: 'Module Configuration', code: 'MODULE_CONFIG', description: 'Enable/disable modules' },
      { name: 'System Settings', code: 'SYSTEM_SETTINGS', description: 'Configure system' },
      { name: 'View Audit Log', code: 'VIEW_AUDIT', description: 'See audit logs' }
    ]
  }
};

/**
 * Get all pages
 */
export const getAllPages = () => {
  return Object.keys(PAGES_AND_FEATURES).map(pageKey => ({
    page: pageKey,
    label: PAGES_AND_FEATURES[pageKey].label,
    icon: PAGES_AND_FEATURES[pageKey].icon,
    featureCount: PAGES_AND_FEATURES[pageKey].features.length
  }));
};

/**
 * Get features for a specific page
 */
export const getPageFeatures = (page) => {
  return PAGES_AND_FEATURES[page]?.features || [];
};

/**
 * Get page info
 */
export const getPageInfo = (page) => {
  return PAGES_AND_FEATURES[page] || null;
};

/**
 * Check if user has permission to see a feature
 */
export const hasFeature = (userFeatures, page, featureCode) => {
  if (userFeatures[page]?.fullAccess) return true;
  
  const pageFeatures = userFeatures[page]?.features || [];
  return pageFeatures.some(f => f.code === featureCode && f.enabled);
};
