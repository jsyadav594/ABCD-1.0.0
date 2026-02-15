import mongoose from 'mongoose';

const roleFeatureSchema = new mongoose.Schema(
  {
    // Role reference
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
      index: true
    },

    // Page/Module name
    page: {
      type: String,
      required: true,
      enum: ['Users', 'Inventory', 'Accessory', 'Peripheral', 'IssueItem', 'Repair', 'Upgrade', 'Report', 'Setup'],
      index: true
    },

    // Features/Buttons visible for this role on this page
    features: [
      {
        name: {
          type: String,
          required: true
          // e.g., 'View', 'Add', 'Edit', 'Delete', 'Export', 'Import', 'Approve', 'Reject'
        },
        code: {
          type: String,
          required: true
          // e.g., 'VIEW_LIST', 'CREATE_NEW', 'EDIT_ITEM', 'DELETE_ITEM'
        },
        enabled: {
          type: Boolean,
          default: true
        },
        description: {
          type: String
        }
      }
    ],

    // Full access to this page or restricted
    fullAccess: {
      type: Boolean,
      default: false
    },

    // Is this a default configuration for new roles
    isDefault: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    // Unique constraint: One role can have only one configuration per page
    unique: [['roleId', 'page'], 'Role already has features configured for this page']
  }
);

// Index for faster queries
roleFeatureSchema.index({ roleId: 1, page: 1 }, { unique: true });
roleFeatureSchema.index({ page: 1 });

export const RoleFeature = mongoose.model('RoleFeature', roleFeatureSchema);
