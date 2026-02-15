// Role-Action Mapping Model
// Maps which actions are available for a specific role
// This is the CORE permission control table

const mongoose = require('mongoose');

const roleActionSchema = new mongoose.Schema(
  {
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: [true, 'Role ID is required']
    },
    actionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Action',
      required: [true, 'Action ID is required']
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
);

// Ensure unique role-action combination
roleActionSchema.index({ roleId: 1, actionId: 1 }, { unique: true });

// Index for fast queries by role
roleActionSchema.index({ roleId: 1, status: 1 });

module.exports = mongoose.model('RoleAction', roleActionSchema);
