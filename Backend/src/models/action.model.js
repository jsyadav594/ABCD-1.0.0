// Action Model - Represents individual actions/permissions within a module
// Examples: user.view, user.create, user.edit, user.delete, etc

const mongoose = require('mongoose');

const actionSchema = new mongoose.Schema(
  {
    moduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Module',
      required: [true, 'Module ID is required']
    },
    name: {
      type: String,
      required: [true, 'Action name is required'],
      trim: true,
      example: 'Create User'
    },
    code: {
      type: String,
      required: [true, 'Action code is required'],
      unique: true,
      lowercase: true,
      example: 'user.create'
    },
    description: {
      type: String,
      default: '',
      example: 'Create new user in system'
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

// Indexes
actionSchema.index({ moduleId: 1 });
actionSchema.index({ code: 1 });
actionSchema.index({ status: 1 });

module.exports = mongoose.model('Action', actionSchema);
