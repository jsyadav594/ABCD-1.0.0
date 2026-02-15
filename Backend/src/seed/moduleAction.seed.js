// Seed file for Modules and Actions
// Run this to populate database with all available modules and their actions

const Module = require('../models/module.model');
const Action = require('../models/action.model');

const modulesData = [
  {
    name: 'USER',
    code: 'user',
    description: 'User Management - Create, edit, delete users and manage permissions',
    icon: 'people',
    displayOrder: 1
  },
  {
    name: 'ORGANIZATION',
    code: 'organization',
    description: 'Organization Management - Manage organization details and settings',
    icon: 'organization',
    displayOrder: 2
  },
  {
    name: 'BRANCH',
    code: 'branch',
    description: 'Branch Management - Manage branch operations and users',
    icon: 'branch',
    displayOrder: 3
  },
  {
    name: 'PAYROLL',
    code: 'payroll',
    description: 'Payroll Management - Manage salaries, deductions, and compensation',
    icon: 'salary',
    displayOrder: 4
  },
  {
    name: 'PROGRESS',
    code: 'progress',
    description: 'Progress Tracking - Manage student progress, marks, and reports',
    icon: 'chart',
    displayOrder: 5
  },
  {
    name: 'LIBRARY',
    code: 'library',
    description: 'Library Management - Manage books, issues, returns, and inventory',
    icon: 'library',
    displayOrder: 6
  },
  {
    name: 'INVENTORY',
    code: 'inventory',
    description: 'Inventory Management - Track items, stock, and purchase orders',
    icon: 'box',
    displayOrder: 7
  },
  {
    name: 'WEBSITE',
    code: 'website',
    description: 'Website Management - Manage content, media, and analytics',
    icon: 'globe',
    displayOrder: 8
  },
  {
    name: 'VISITOR MANAGEMENT',
    code: 'visitor',
    description: 'Visitor Management - Log visitors, check-in/out, and manage passes',
    icon: 'users',
    displayOrder: 9
  },
  {
    name: 'MEDICAL',
    code: 'medical',
    description: 'Medical Records - Manage health records, vaccinations, and appointments',
    icon: 'health',
    displayOrder: 10
  }
];

const actionsData = {
  user: [
    { name: 'View Users', code: 'user.view', description: 'List all users', order: 1 },
    { name: 'Create User', code: 'user.create', description: 'Create new user', order: 2 },
    { name: 'Edit User', code: 'user.edit', description: 'Update user information', order: 3 },
    { name: 'Delete User', code: 'user.delete', description: 'Remove user from system', order: 4 },
    { name: 'View User Details', code: 'user.view_details', description: 'See full user profile', order: 5 },
    { name: 'Change User Status', code: 'user.change_status', description: 'Active/Inactive toggle', order: 6 },
    { name: 'Reset Password', code: 'user.reset_password', description: 'Force password reset', order: 7 },
    { name: 'Assign Role', code: 'user.assign_role', description: 'Change user role', order: 8 },
    { name: 'Export Users', code: 'user.export', description: 'Download user list', order: 9 },
    { name: 'Import Users', code: 'user.import', description: 'Bulk upload users', order: 10 },
    { name: 'View User Activity', code: 'user.view_activity', description: 'See audit logs', order: 11 },
    { name: 'Manage Permissions', code: 'user.manage_permissions', description: 'Set individual permissions', order: 12 }
  ],
  organization: [
    { name: 'View Organizations', code: 'organization.view', description: 'List all organizations', order: 1 },
    { name: 'Create Organization', code: 'organization.create', description: 'Create new organization', order: 2 },
    { name: 'Edit Organization', code: 'organization.edit', description: 'Update organization', order: 3 },
    { name: 'Delete Organization', code: 'organization.delete', description: 'Remove organization', order: 4 },
    { name: 'View Details', code: 'organization.view_details', description: 'Full organization profile', order: 5 },
    { name: 'Change Status', code: 'organization.change_status', description: 'Active/Inactive', order: 6 },
    { name: 'View Activity', code: 'organization.view_activity', description: 'Audit logs', order: 7 }
  ],
  branch: [
    { name: 'View Branches', code: 'branch.view', description: 'List all branches', order: 1 },
    { name: 'Create Branch', code: 'branch.create', description: 'Create new branch', order: 2 },
    { name: 'Edit Branch', code: 'branch.edit', description: 'Update branch', order: 3 },
    { name: 'Delete Branch', code: 'branch.delete', description: 'Remove branch', order: 4 },
    { name: 'View Details', code: 'branch.view_details', description: 'Full branch profile', order: 5 },
    { name: 'Change Status', code: 'branch.change_status', description: 'Active/Inactive', order: 6 },
    { name: 'Manage Users', code: 'branch.manage_users', description: 'Assign users to branch', order: 7 },
    { name: 'View Reports', code: 'branch.view_reports', description: 'Branch analytics', order: 8 }
  ],
  payroll: [
    { name: 'View Payroll', code: 'payroll.view', description: 'View payroll data', order: 1 },
    { name: 'Create Salary Slip', code: 'payroll.create_slip', description: 'Generate salary slip', order: 2 },
    { name: 'Approve Payroll', code: 'payroll.approve', description: 'Approve payroll', order: 3 },
    { name: 'Generate Report', code: 'payroll.report', description: 'Payroll reports', order: 4 },
    { name: 'Export Data', code: 'payroll.export', description: 'Export payroll data', order: 5 },
    { name: 'View Payment History', code: 'payroll.view_history', description: 'Payment records', order: 6 },
    { name: 'Manage Deductions', code: 'payroll.manage_deductions', description: 'Deduction management', order: 7 },
    { name: 'Configure Salary', code: 'payroll.configure', description: 'Salary structure setup', order: 8 }
  ],
  progress: [
    { name: 'View Progress', code: 'progress.view', description: 'View student progress', order: 1 },
    { name: 'Enter Marks', code: 'progress.enter_marks', description: 'Add student marks', order: 2 },
    { name: 'Submit Progress', code: 'progress.submit', description: 'Submit progress report', order: 3 },
    { name: 'View Reports', code: 'progress.view_reports', description: 'Progress reports', order: 4 },
    { name: 'Generate Transcript', code: 'progress.transcript', description: 'Student transcript', order: 5 },
    { name: 'Export Data', code: 'progress.export', description: 'Export progress data', order: 6 },
    { name: 'Manage Assessment', code: 'progress.manage_assessment', description: 'Assessment criteria', order: 7 }
  ],
  library: [
    { name: 'View Books', code: 'library.view', description: 'View book catalog', order: 1 },
    { name: 'Issue Book', code: 'library.issue', description: 'Issue book to member', order: 2 },
    { name: 'Return Book', code: 'library.return', description: 'Record book return', order: 3 },
    { name: 'Renew Book', code: 'library.renew', description: 'Renew book issue', order: 4 },
    { name: 'View History', code: 'library.view_history', description: 'Member history', order: 5 },
    { name: 'Create Fine', code: 'library.create_fine', description: 'Generate fine', order: 6 },
    { name: 'Generate Report', code: 'library.report', description: 'Library reports', order: 7 },
    { name: 'Manage Catalog', code: 'library.manage_catalog', description: 'Book management', order: 8 }
  ],
  inventory: [
    { name: 'View Inventory', code: 'inventory.view', description: 'View items', order: 1 },
    { name: 'Add Item', code: 'inventory.add', description: 'Add new item', order: 2 },
    { name: 'Edit Item', code: 'inventory.edit', description: 'Update item', order: 3 },
    { name: 'Delete Item', code: 'inventory.delete', description: 'Remove item', order: 4 },
    { name: 'Update Stock', code: 'inventory.update_stock', description: 'Adjust stock', order: 5 },
    { name: 'Create PO', code: 'inventory.create_po', description: 'Purchase order', order: 6 },
    { name: 'View Reports', code: 'inventory.view_reports', description: 'Stock reports', order: 7 },
    { name: 'Export Data', code: 'inventory.export', description: 'Export inventory', order: 8 }
  ],
  website: [
    { name: 'View Website', code: 'website.view', description: 'View website', order: 1 },
    { name: 'Edit Content', code: 'website.edit_content', description: 'Edit page content', order: 2 },
    { name: 'Publish Content', code: 'website.publish', description: 'Publish pages', order: 3 },
    { name: 'View Analytics', code: 'website.analytics', description: 'Site analytics', order: 4 },
    { name: 'Manage Media', code: 'website.manage_media', description: 'Image/video management', order: 5 },
    { name: 'Update Settings', code: 'website.settings', description: 'Website settings', order: 6 },
    { name: 'View Reports', code: 'website.view_reports', description: 'Traffic reports', order: 7 }
  ],
  visitor: [
    { name: 'View Visitors', code: 'visitor.view', description: 'View visitor list', order: 1 },
    { name: 'Log Visitor', code: 'visitor.log', description: 'Record visitor', order: 2 },
    { name: 'Check-in/Out', code: 'visitor.checkinout', description: 'Check-in/out', order: 3 },
    { name: 'View History', code: 'visitor.view_history', description: 'Visit history', order: 4 },
    { name: 'Generate Report', code: 'visitor.report', description: 'Visitor reports', order: 5 },
    { name: 'Manage Passes', code: 'visitor.manage_passes', description: 'Pass management', order: 6 },
    { name: 'Send Notification', code: 'visitor.notify', description: 'Send notifications', order: 7 }
  ],
  medical: [
    { name: 'View Records', code: 'medical.view', description: 'View medical records', order: 1 },
    { name: 'Add Record', code: 'medical.add', description: 'Add health record', order: 2 },
    { name: 'Update Vaccination', code: 'medical.vaccination', description: 'Update vaccination', order: 3 },
    { name: 'View Medications', code: 'medical.view_meds', description: 'View medications', order: 4 },
    { name: 'Generate Report', code: 'medical.report', description: 'Health report', order: 5 },
    { name: 'Create Appointment', code: 'medical.appointment', description: 'Schedule appointment', order: 6 },
    { name: 'View History', code: 'medical.view_history', description: 'Medical history', order: 7 }
  ]
};

const seedModulesAndActions = async () => {
  try {
    console.log('Seeding modules and actions...');

    // Clear existing data
    await Module.deleteMany({});
    await Action.deleteMany({});

    // Create modules
    const createdModules = await Module.insertMany(modulesData);
    console.log(`✅ Created ${createdModules.length} modules`);

    // Create actions for each module
    let totalActions = 0;
    for (const module of createdModules) {
      const moduleCode = module.code;
      const actions = actionsData[moduleCode] || [];

      if (actions.length > 0) {
        const actionsWithModuleId = actions.map(action => ({
          ...action,
          moduleId: module._id,
          displayOrder: action.order
        }));

        await Action.insertMany(actionsWithModuleId);
        totalActions += actions.length;
        console.log(`✅ Created ${actions.length} actions for ${module.name} module`);
      }
    }

    console.log(`✅ Seed completed! Total actions: ${totalActions}`);
    return { success: true, modules: createdModules.length, actions: totalActions };
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { seedModulesAndActions };
