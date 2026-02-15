// Role Setup Controller
// Handles all logic for the 4-step role configuration wizard

const Role = require('../models/role.model');
const Module = require('../models/module.model');
const Action = require('../models/action.model');
const RoleModule = require('../models/roleModule.model');
const RoleAction = require('../models/roleAction.model');

// ============================================================================
// STEP 1: Get Role Profile (Create/Edit)
// ============================================================================
exports.getRoleProfile = async (req, res) => {
  try {
    const { roleId } = req.params;

    if (roleId && roleId !== 'new') {
      const role = await Role.findById(roleId);
      if (!role) {
        return res.status(404).json({ message: 'Role not found' });
      }
      return res.json({ success: true, data: role });
    }

    // Return empty role template for new role
    return res.json({ success: true, data: null });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 2: Get All Available Modules
// ============================================================================
exports.getAvailableModules = async (req, res) => {
  try {
    const modules = await Module.find({ status: 'active' })
      .sort({ displayOrder: 1 })
      .lean();

    res.json({ success: true, data: modules });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 2: Save Selected Modules for a Role
// ============================================================================
exports.saveRoleModules = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { selectedModuleIds } = req.body;

    if (!Array.isArray(selectedModuleIds)) {
      return res.status(400).json({ message: 'selectedModuleIds must be an array' });
    }

    // Delete existing module mappings for this role
    await RoleModule.deleteMany({ roleId });

    // Create new mappings
    if (selectedModuleIds.length > 0) {
      const moduleMapping = selectedModuleIds.map(moduleId => ({
        roleId,
        moduleId,
        status: 'active'
      }));

      await RoleModule.insertMany(moduleMapping);
    }

    res.json({ success: true, message: `${selectedModuleIds.length} modules assigned to role` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 2: Get Selected Modules for a Role (for editing)
// ============================================================================
exports.getRoleSelectedModules = async (req, res) => {
  try {
    const { roleId } = req.params;

    const selectedModules = await RoleModule.find({ 
      roleId, 
      status: 'active' 
    }).distinct('moduleId');

    const moduleData = await Module.find({ _id: { $in: selectedModules } })
      .sort({ displayOrder: 1 })
      .lean();

    res.json({ success: true, data: moduleData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 3: Get Actions for a Specific Module
// ============================================================================
exports.getModuleActions = async (req, res) => {
  try {
    const { moduleId } = req.params;

    const actions = await Action.find({ 
      moduleId, 
      status: 'active' 
    }).sort({ displayOrder: 1 }).lean();

    res.json({ success: true, data: actions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 3: Save Actions for a Role in a Module
// ============================================================================
exports.saveModuleActions = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { moduleId, selectedActionIds } = req.body;

    if (!Array.isArray(selectedActionIds)) {
      return res.status(400).json({ message: 'selectedActionIds must be an array' });
    }

    // Get all actions for this module
    const allActions = await Action.find({ moduleId }).distinct('_id');

    // Delete existing action mappings for this role+module
    await RoleAction.deleteMany({ 
      roleId, 
      actionId: { $in: allActions } 
    });

    // Create new mappings
    if (selectedActionIds.length > 0) {
      const actionMapping = selectedActionIds.map(actionId => ({
        roleId,
        actionId,
        status: 'active'
      }));

      await RoleAction.insertMany(actionMapping);
    }

    res.json({ success: true, message: `${selectedActionIds.length} actions assigned` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 3: Get Selected Actions for a Role in a Specific Module
// ============================================================================
exports.getRoleModuleActions = async (req, res) => {
  try {
    const { roleId, moduleId } = req.params;

    const selectedActions = await RoleAction.find({ roleId })
      .populate({
        path: 'actionId',
        match: { moduleId },
        select: '_id'
      })
      .distinct('actionId');

    res.json({ success: true, data: selectedActions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 4: Get Complete Role Configuration Review
// ============================================================================
exports.getRoleConfiguration = async (req, res) => {
  try {
    const { roleId } = req.params;

    const role = await Role.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: 'Role not found' });
    }

    // Get selected modules for this role
    const roleModules = await RoleModule.find({ roleId, status: 'active' })
      .populate('moduleId', 'name code description icon')
      .lean();

    // For each module, get selected actions
    const configuration = [];
    for (const rm of roleModules) {
      const selectedActions = await RoleAction.find({ roleId })
        .populate({
          path: 'actionId',
          match: { moduleId: rm.moduleId._id },
          select: 'name code description'
        })
        .lean();

      configuration.push({
        moduleId: rm.moduleId._id,
        moduleName: rm.moduleId.name,
        moduleCode: rm.moduleId.code,
        totalActionsAvailable: await Action.countDocuments({ moduleId: rm.moduleId._id }),
        selectedActions: selectedActions.filter(sa => sa.actionId).map(sa => sa.actionId)
      });
    }

    res.json({ 
      success: true, 
      data: {
        role: {
          id: role._id,
          name: role.name,
          description: role.description,
          level: role.level
        },
        modules: configuration,
        totalModules: configuration.length,
        totalActionsEnabled: await RoleAction.countDocuments({ roleId, status: 'active' })
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// STEP 4: Complete Role Setup (Final Submit)
// ============================================================================
exports.completeRoleSetup = async (req, res) => {
  try {
    const { roleId } = req.params;
    const { name, description, level, modules } = req.body;

    // Validate input
    if (!name || !Array.isArray(modules)) {
      return res.status(400).json({ message: 'Invalid role data' });
    }

    // Update/Create role
    let role = await Role.findByIdAndUpdate(
      roleId,
      { name, description, level, status: 'active' },
      { new: true, runValidators: true }
    );

    if (!role) {
      role = await Role.create({ name, description, level, status: 'active' });
    }

    // Clear existing mappings
    await RoleModule.deleteMany({ roleId: role._id });
    await RoleAction.deleteMany({ roleId: role._id });

    // Save new mappings
    for (const module of modules) {
      const { moduleId, actionIds } = module;

      // Save module
      await RoleModule.create({ roleId: role._id, moduleId, status: 'active' });

      // Save actions
      if (Array.isArray(actionIds) && actionIds.length > 0) {
        const actions = actionIds.map(actionId => ({
          roleId: role._id,
          actionId,
          status: 'active'
        }));
        await RoleAction.insertMany(actions);
      }
    }

    res.json({ 
      success: true, 
      message: 'Role setup completed successfully',
      data: { roleId: role._id, roleName: role.name }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// Utility: Get all roles with their action count
// ============================================================================
exports.getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({ status: 'active' }).lean();

    // Add action count for each role
    const rolesWithCount = await Promise.all(
      roles.map(async (role) => ({
        ...role,
        modulesAssigned: await RoleModule.countDocuments({ roleId: role._id, status: 'active' }),
        actionsAssigned: await RoleAction.countDocuments({ roleId: role._id, status: 'active' })
      }))
    );

    res.json({ success: true, data: rolesWithCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============================================================================
// Utility: Check if user has specific action permission
// ============================================================================
exports.checkUserActionPermission = async (req, res) => {
  try {
    const { userId, actionCode } = req.params;

    // Get user and find their role
    const User = require('../models/user.model');
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find action by code
    const action = await Action.findOne({ code: actionCode });
    if (!action) {
      return res.status(404).json({ message: 'Action not found' });
    }

    // Check if role has this action
    const hasPermission = await RoleAction.findOne({
      roleId: user.role,
      actionId: action._id,
      status: 'active'
    });

    res.json({ 
      success: true, 
      hasPermission: !!hasPermission,
      userId,
      actionCode
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
