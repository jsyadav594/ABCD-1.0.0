import { Router } from 'express';
import {
  getRoleFeatures,
  getPageFeatures,
  updateRoleFeatures,
  bulkUpdateRoleFeatures,
  deletePageFeatures,
  getAllRolesWithFeatures,
  getUserVisibleFeatures
} from '../controllers/roleFeature.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/permission.middleware.js';

const router = Router();

// Protected routes - require authentication
router.use(protect);

/**
 * Get user's visible features (no params route comes first to avoid param conflicts)
 * GET /api/role-features/user/visible
 */
router.get('/user/visible', getUserVisibleFeatures);

/**
 * Get all roles with their feature configurations
 * GET /api/role-features/all
 */
router.get('/all', authorize('ROLE_MANAGE'), getAllRolesWithFeatures);

/**
 * Get features for a specific role
 * GET /api/role-features/:roleId
 */
router.get('/:roleId', authorize('ROLE_MANAGE'), getRoleFeatures);

/**
 * Get features for a specific page of a role
 * GET /api/role-features/:roleId/page/:page
 */
router.get('/:roleId/page/:page', getPageFeatures);

/**
 * Update features for a page of a role
 * PUT /api/role-features/:roleId/page/:page
 */
router.put(
  '/:roleId/page/:page',
  authorize('ROLE_MANAGE'),
  updateRoleFeatures
);

/**
 * Bulk update features for multiple pages of a role
 * PUT /api/role-features/:roleId/bulk
 */
router.put(
  '/:roleId/bulk',
  authorize('ROLE_MANAGE'),
  bulkUpdateRoleFeatures
);

/**
 * Delete features for a page
 * DELETE /api/role-features/:roleId/page/:page
 */
router.delete(
  '/:roleId/page/:page',
  authorize('ROLE_MANAGE'),
  deletePageFeatures
);

export default router;
