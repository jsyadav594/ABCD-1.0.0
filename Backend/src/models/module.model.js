// Module Model - Represents available modules in system
// Modules: USER, ORGANIZATION, BRANCH, PAYROLL, PROGRESS, LIBRARY, INVENTORY, WEBSITE, VISITOR MGMT, MEDICAL

const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Module name is required'],
      unique: true,
      trim: true,
      example: 'USER'
    },
    code: {
      type: String,
      required: [true, 'Module code is required'],
      unique: true,
      uppercase: true,
      example: 'user'
    },
    description: {
      type: String,
      default: '',
      example: 'User Management Module'
    },
    icon: {
      type: String,
      default: 'cube',
      example: 'people'
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    },
    displayOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

// Indexes for fast queries
moduleSchema.index({ code: 1 });
moduleSchema.index({ status: 1 });

module.exports = mongoose.model('Module', moduleSchema);
