// Role-Module Mapping Model
// Maps which modules are accessible for a specific role
// Used in Step 2 of the wizard to define module access

const mongoose = require('mongoose');

const roleModuleSchema = new mongoose.Schema(
  {
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: [true, 'Role ID is required']
    },
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: [true, 'Module ID is required']
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

// Ensure unique role-module combination
roleModuleSchema.index({ roleId: 1, moduleId: 1 }, { unique: true });

// Index for fast queries by role
roleModuleSchema.index({ roleId: 1, status: 1 });

module.exports = mongoose.model('RoleModule', roleModuleSchema);
