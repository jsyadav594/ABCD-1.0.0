import { RoleFeature } from '../models/roleFeature.model.js';
import { Role } from '../models/role.model.js';
import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Get all features available for a role
 */
export const getRoleFeatures = asyncHandler(async (req, res) => {
  const { roleId } = req.params;

  // Verify role exists
  const role = await Role.findById(roleId);
  if (!role) {
    throw new apiError(404, 'Role not found');
  }

  const features = await RoleFeature.find({ roleId });

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { role, features },
        'Role features fetched successfully'
      )
    );
});

/**
 * Get features for a specific page
 */
export const getPageFeatures = asyncHandler(async (req, res) => {
  const { roleId, page } = req.params;

  const features = await RoleFeature.findOne({ roleId, page });

  if (!features) {
    return res
      .status(200)
      .json(new apiResponse(200, null, 'No features configured for this role'));
  }

  return res
    .status(200)
    .json(new apiResponse(200, features, 'Page features fetched successfully'));
});

/**
 * Update features for a role
 */
export const updateRoleFeatures = asyncHandler(async (req, res) => {
  const { roleId } = req.params;
  const { page, features, fullAccess } = req.body;

  if (!page || !features) {
    throw new apiError(400, 'Page and features are required');
  }

  // Verify role exists
  const role = await Role.findById(roleId);
  if (!role) {
    throw new apiError(404, 'Role not found');
  }

  // Update or create role-feature mapping
  const roleFeature = await RoleFeature.findOneAndUpdate(
    { roleId, page },
    {
      features,
      fullAccess: fullAccess || false
    },
    { new: true, upsert: true }
  );

  return res
    .status(200)
    .json(new apiResponse(200, roleFeature, 'Features updated successfully'));
});

/**
 * Bulk update features for multiple pages
 */
export const bulkUpdateRoleFeatures = asyncHandler(async (req, res) => {
  const { roleId } = req.params;
  const { featuresConfig } = req.body;

  if (!Array.isArray(featuresConfig) || featuresConfig.length === 0) {
    throw new apiError(400, 'Features configuration array is required');
  }

  // Verify role exists
  const role = await Role.findById(roleId);
  if (!role) {
    throw new apiError(404, 'Role not found');
  }

  const updatedFeatures = [];

  for (const config of featuresConfig) {
    const { page, features, fullAccess } = config;

    if (!page || !features) {
      throw new apiError(400, `Page and features required for all configurations`);
    }

    const roleFeature = await RoleFeature.findOneAndUpdate(
      { roleId, page },
      {
        features,
        fullAccess: fullAccess || false
      },
      { new: true, upsert: true }
    );

    updatedFeatures.push(roleFeature);
  }

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        updatedFeatures,
        'All features updated successfully'
      )
    );
});

/**
 * Delete features configuration for a page
 */
export const deletePageFeatures = asyncHandler(async (req, res) => {
  const { roleId, page } = req.params;

  const deleted = await RoleFeature.findOneAndDelete({ roleId, page });

  if (!deleted) {
    throw new apiError(404, 'Role features not found');
  }

  return res
    .status(200)
    .json(new apiResponse(200, null, 'Features deleted successfully'));
});

/**
 * Get all roles with their feature configurations
 */
export const getAllRolesWithFeatures = asyncHandler(async (req, res) => {
  const roles = await Role.find({ isActive: true });
  
  const rolesWithFeatures = await Promise.all(
    roles.map(async (role) => {
      const features = await RoleFeature.find({ roleId: role._id });
      return {
        ...role.toObject(),
        roleFeatures: features
      };
    })
  );

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        rolesWithFeatures,
        'All roles with features fetched successfully'
      )
    );
});

/**
 * Get features visibility for logged-in user
 * This determines what buttons/features the user can see
 */
export const getUserVisibleFeatures = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  // Import User model dynamically
  const { User } = await import('../models/user.model.js');
  const user = await User.findById(userId).select('roleId');

  if (!user) {
    throw new apiError(404, 'User not found');
  }

  // Get role features
  const roleId = user.roleId;
  const features = await RoleFeature.find({ roleId });

  const visibleFeatures = {};
  
  features.forEach((feature) => {
    if (feature.fullAccess) {
      visibleFeatures[feature.page] = { fullAccess: true };
    } else {
      visibleFeatures[feature.page] = {
        features: feature.features.filter(f => f.enabled)
      };
    }
  });

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        visibleFeatures,
        'User visible features fetched successfully'
      )
    );
});
