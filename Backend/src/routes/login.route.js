import { Router } from "express";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  // changePassword,
  // resetPassword,
  unlockUserAccount,
  getLoginHistory,
  getActiveDevices,
  logoutFromDevice,
  getLoginAttempts,
} from "../controllers/userLogin.controller.js";
import { validate } from "../middlewares/validation.middleware.js";
import Joi from "joi";

const router = Router();

/**
 * Login/Logout Validation Schemas
 */
const loginSchema = Joi.object({
  username: Joi.string()
    .trim()
    .min(3)
    .required()
    .messages({
      'string.empty': 'Username is required',
      'any.required': 'Username is required',
    }),
  password: Joi.string()
    .min(8)
    .required()
    .messages({
      'string.empty': 'Password is required',
      'string.min': 'Password must be at least 8 characters',
      'any.required': 'Password is required',
    }),
  deviceInfo: Joi.object({
    id: Joi.string().optional(),
    name: Joi.string().optional(),
  }).optional(),
});

const logoutSchema = Joi.object({
  deviceId: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'Device ID is required',
      'any.required': 'Device ID is required',
    }),
  userId: Joi.string()
    .trim()
    .required()
    .messages({
      'string.empty': 'User ID is required',
      'any.required': 'User ID is required',
    }),
});

// ==================== Public Routes ====================

// POST /api/auth/register
router.post("/register", registerUser);

// POST /api/auth/login
router.post("/login", loginUser);

// POST /api/auth/refresh-token
router.post("/refresh-token", refreshAccessToken);

// POST /api/auth/logout
router.post("/logout", logoutUser);



// POST /api/auth/unlock-account
router.post("/unlock-account", unlockUserAccount);

// GET /api/auth/login-history/:userId
router.get("/login-history/:userId", getLoginHistory);

// GET /api/auth/active-devices/:userId
router.get("/active-devices/:userId", getActiveDevices);

// POST /api/auth/logout-device
router.post("/logout-device", logoutFromDevice);

// GET /api/auth/login-attempts/:userId

router.get("/login-attempts/:userId", getLoginAttempts);

router.post(
  "/logout",
  validate(logoutSchema, 'body'),
  logoutUser,
);



export default router;
