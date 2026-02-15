# Role Setup - Complete Design & Implementation Guide

## 1️⃣ OVERALL ARCHITECTURE

### Multi-Step Wizard Flow
```
STEP 1: PROFILE        → Role name, description
STEP 2: MODULES        → Select which modules this role can access
STEP 3: ACTIONS        → For each module, select available actions
STEP 4: REVIEW         → Confirm all settings
```

### UI Layout (Same as Design Spec)
- **Left Sidebar**: Vertical stepper with chevron containers
- **Right Panel**: Content area in white card with light grey background
- **Colors**: Teal accent (#2bbbad), Blue checkbox (#1e88e5), Green button (#5cb85c)

---

## 2️⃣ TERMINOLOGY CLARITY

❌ **Don't use**: "Services" (confusing)  
✅ **USE**: **"Actions"** or **"Operations"** or **"Permissions"**

**Recommendation**: Use **"Actions"** (most user-friendly for Indian context)
- Example: "Create User Action", "Edit User Action", "Delete User Action"

---

## 3️⃣ MODULE STRUCTURE & ACTIONS

### **USER MODULE** - All Available Actions

| Sr. | Action Name | Code | Description |
|-----|------------|------|-------------|
| 1 | View Users | `user.view` | List all users |
| 2 | Create User | `user.create` | Create new user |
| 3 | Edit User | `user.edit` | Update user info |
| 4 | Delete User | `user.delete` | Remove user |
| 5 | View User Details | `user.view_details` | See full user profile |
| 6 | Change User Status | `user.change_status` | Active/Inactive toggle |
| 7 | Reset Password | `user.reset_password` | Force password reset |
| 8 | Assign Role | `user.assign_role` | Change user role |
| 9 | Export Users | `user.export` | Download user list |
| 10 | Import Users | `user.import` | Bulk upload users |
| 11 | View User Activity | `user.view_activity` | See audit logs |
| 12 | Manage User Permissions | `user.manage_permissions` | Set individual permissions |

### **OTHER MODULES** - Sample Actions

**ORGANIZATION MODULE**
```
- View Organizations
- Create Organization
- Edit Organization
- Delete Organization
- View Organization Details
- Change Organization Status
- View Organization Activity
```

**BRANCH MODULE**
```
- View Branches
- Create Branch
- Edit Branch
- Delete Branch
- View Branch Details
- Change Branch Status
- Manage Branch Users
- View Branch Reports
```

**PAYROLL MODULE**
```
- View Payroll
- Create Salary Slip
- Approve Payroll
- Generate Payroll Report
- Export Payroll Data
- View Payment History
- Manage Deductions
- Configure Salary Structure
```

**PROGRESS MODULE**
```
- View Progress
- Enter Marks
- Submit Progress
- View Reports
- Generate Transcript
- Export Progress Data
- Manage Assessment Criteria
```

**INVENTORY MODULE**
```
- View Inventory
- Add Item
- Edit Item
- Delete Item
- Update Stock
- Create Purchase Order
- View Stock Reports
- Export Inventory Data
```

**LIBRARY MODULE**
```
- View Books
- Issue Book
- Return Book
- Renew Book
- View Member History
- Create Fine
- Generate Report
- Manage Catalog
```

**WEBSITE MODULE**
```
- View Website
- Edit Content
- Publish Content
- View Analytics
- Manage Media
- Update Settings
- View Traffic Report
```

**VISITOR MANAGEMENT MODULE**
```
- View Visitors
- Log Visitor
- Check-in/Check-out
- View Visit History
- Generate Report
- Manage Passes
- Send Notifications
```

**MEDICAL MODULE**
```
- View Medical Records
- Add Health Record
- Update Vaccination
- View Medications
- Generate Health Report
- Create Appointment
- View Medical History
```

---

## 4️⃣ UI DESIGN - STEP 3 (ACTIONS PAGE)

```
┌─────────────────────────────────────────────────────────┐
│ LEFT SIDEBAR                    │  RIGHT PANEL          │
│                                 │                       │
│ 1️⃣ PROFILE                      │  Module Actions ✓     │
│                                 │                       │
│ 2️⃣ MODULES ✓                    │  Selected: USER       │
│                                 │                       │
│ 3️⃣ ACTIONS (ACTIVE)             │  📋 Available Actions │
│   🟢 (green/teal accent)         │                       │
│                                 │  ☐ View Users        │
│ 4️⃣ REVIEW                       │  ☑ Create User       │
│                                 │  ☑ Edit User         │
│ << BACK TO USERS                │  ☑ Delete User       │
│                                 │  ☐ View Details      │
│                                 │  ☑ Change Status     │
│                                 │  ☑ Reset Password    │
│                                 │  ☐ Assign Role       │
│                                 │  ☐ Export Users      │
│                                 │  ☐ Import Users      │
│                                 │  ☐ View Activity     │
│                                 │  ☐ Manage Permissions│
│                                 │                       │
│                                 │  [✓ NEXT] [❌ BACK]  │
└─────────────────────────────────────────────────────────┘
```

### **ACTIONS Page - Detail Layout**

**Header**
```
STEP 3: Select Actions for Each Module
Subtitle: Configure what this role can do in each module
```

**Module Selector - DROPDOWN (IMPORTANT)**
```
┌─────────────────────────────────┐
│ Select Module:  [USER ▼]        │  ← Shows ONLY selected modules from Step 2
│                                 │    Dropdown shows:
│                                 │    - USER
│                                 │    - ORGANIZATION  
│                                 │    - PAYROLL
│                                 │    - etc (only pre-selected ones)
└─────────────────────────────────┘
```

**Actions Checklist** (changes based on selected module in dropdown)
```
Currently Showing Actions for: USER MODULE (12 available)

☐ View Users                    Light grey unchecked
☑ Create User                   Blue checked
☑ Edit User                     Blue checked
☑ Delete User                   Blue checked
☐ View User Details
☑ Change User Status
☑ Reset Password
☐ Assign Role
☐ Export Users
☐ Import Users
☐ View User Activity
☐ Manage User Permissions

Progress: 6 of 12 actions selected ✓
```

**Navigation Between Modules**
```
When user selects different module from dropdown:
- Previous module's selections are SAVED automatically
- New module's actions are loaded
- User sees: "Module changed to ORGANIZATION" notification
- Can switch back to previous modules without losing selections
```

**Features**
- ✅ Individual checkbox per action
- 🎨 Blue checkbox when selected
- 📋 Action description on mouseover (tooltip)
- 🔍 Search box to filter actions
- 📊 Counter: "X actions selected out of 12"
- ✅ Select All / Deselect All buttons

---

## 5️⃣ DATABASE SCHEMA STRUCTURE

### **Role Table** (Already exists, add if needed)
```sql
CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  organization_id INT,
  branch_id INT,
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP
);
```

### **Module Table** (New)
```sql
CREATE TABLE modules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Action Table** (New)
```sql
CREATE TABLE actions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  module_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);
```

### **Role-Module Mapping** (New)
```sql
CREATE TABLE role_modules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_id INT NOT NULL,
  module_id INT NOT NULL,
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (module_id) REFERENCES modules(id),
  UNIQUE KEY unique_role_module (role_id, module_id)
);
```

### **Role-Action Mapping** (New - MOST IMPORTANT)
```sql
CREATE TABLE role_actions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_id INT NOT NULL,
  action_id INT NOT NULL,
  status ENUM('active', 'inactive'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (action_id) REFERENCES actions(id),
  UNIQUE KEY unique_role_action (role_id, action_id)
);
```

---

## 6️⃣ API ENDPOINTS STRUCTURE

### **Get Modules for Role Setup**
```
GET /api/v1/setup/modules
Response: [
  {
    id: 1,
    name: "USER",
    code: "user",
    icon: "people",
    description: "User Management"
  },
  ...
]
```

### **Get Actions for a Module**
```
GET /api/v1/setup/modules/:moduleId/actions
Response: [
  {
    id: 1,
    name: "View Users",
    code: "user.view",
    description: "List all users in system"
  },
  ...
]
```

### **Get Current Role Configuration**
```
GET /api/v1/setup/roles/:roleId/configuration
Response: {
  role: { id, name, description },
  modules: [
    {
      id: 1,
      name: "USER",
      actions: [1, 2, 3, 5, 6, 7] // Selected action IDs
    }
  ]
}
```

### **Save Role Configuration**
```
POST /api/v1/setup/roles
Body: {
  name: "Branch Manager",
  description: "Can manage branch operations",
  modules: [
    {
      moduleId: 1,
      actionIds: [1, 2, 3, 5, 6, 7]
    },
    {
      moduleId: 2,
      actionIds: [1, 2, 3, 4]
    }
  ]
}
```

---

## 7️⃣ IMPLEMENTATION CHECKLIST

- [ ] Create `modules` table & seed with all modules
- [ ] Create `actions` table & seed with all actions for each module
- [ ] Create `role_modules` & `role_actions` joining tables
- [ ] Create Module model with getAll, getById methods
- [ ] Create Action model with getByModuleId method
- [ ] Create roleFeature controller (rename from current permission system)
  - [ ] getModules()
  - [ ] getActions()
  - [ ] getRoleConfiguration()
  - [ ] saveRoleConfiguration()
- [ ] Create roleSetup routes for API endpoints
- [ ] Frontend: Role wizard component (Step 1-4)
  - [ ] Step 1: Profile form
  - [ ] Step 2: Module tree selector
  - [ ] Step 3: Actions checker per module
  - [ ] Step 4: Review & confirm
- [ ] Frontend: Action permission checker middleware

---

## 8️⃣ FRONTEND COMPONENT STRUCTURE

```
/src/components/RoleSetup/
  ├── RoleSetupWizard.jsx (Main component)
  ├── Step1Profile.jsx (Role name, description)
  ├── Step2Modules.jsx (Module tree selector - like your design)
  ├── Step3Actions.jsx (Action per module checker)
  ├── Step4Review.jsx (Final confirmation)
  ├── StepperNavigation.jsx (Left sidebar)
  ├── ModuleTree.jsx (Reusable tree component)
  └── styles/
      └── roleSetup.css
```

---

## 9️⃣ PERMISSION CHECK MIDDLEWARE

After role-action setup, use this in API:

```javascript
// Middleware to check if user has action permission
async function checkActionPermission(req, res, next) {
  const userId = req.user.id;
  const requiredAction = req.actionCode; // e.g., "user.create"
  
  const user = await User.findById(userId).populate('role');
  const hasAction = await RoleAction.findOne({
    role_id: user.role.id,
    action: { code: requiredAction },
    status: 'active'
  });
  
  if (!hasAction) {
    return res.status(403).json({ 
      message: "You don't have permission for this action" 
    });
  }
  
  next();
}
```

---

## 🔟 EXAMPLE - USER ROLE SETUP

**Scenario**: Create a "Teacher" role who can manage students

**Step 1 - PROFILE**
```
Role Name: Teacher
Description: Can manage student records and progress
```

**Step 2 - MODULES**
```
Select Modules:
☑ USER (for managing student users)
☑ PROGRESS (for entering marks)
☑ LIBRARY (for issuing books)
☐ PAYROLL
☐ INVENTORY
```

**Step 3 - ACTIONS**
```
Switch to USER Module:
☐ Create User ❌ (Teacher can't create new students)
☑ Edit User ✅ (Can update student info)
☐ Delete User ❌
☑ Reset Password ✅
☐ Assign Role ❌

Switch to PROGRESS Module:
☑ View Progress ✅
☑ Enter Marks ✅
☑ Submit Progress ✅
☐ Manage Assessment ❌

Switch to LIBRARY Module:
☑ View Books ✅
☑ Issue Book ✅
☑ Return Book ✅
☐ Manage Catalog ❌
```

**Step 4 - REVIEW**
```
Role: Teacher
Modules: USER, PROGRESS, LIBRARY
Actions Summary:
  USER: 2 actions enabled
  PROGRESS: 3 actions enabled
  LIBRARY: 3 actions enabled
  TOTAL: 8 actions

[✓ SUBMIT]
```

---

## 1️⃣1️⃣ BENEFIT OF THIS APPROACH

✅ **Granular Control**: Enable/disable specific actions per role  
✅ **Flexible**: Add new actions anytime without code changes  
✅ **Audit Trail**: Know exactly who can do what  
✅ **UI-Driven**: No API coding needed to add new actions  
✅ **Scalable**: Works for unlimited modules/actions  
✅ **User-Friendly**: Visual wizard makes it simple  
✅ **Security**: Database-backed, not hardcoded  

---

## 1️⃣2️⃣ NEXT STEPS

1. **Review this design** - Confirm action lists for each module
2. **Create database tables** - Use schema provided above
3. **Seed data** - Add all modules and actions
4. **Build backend APIs** - Create controllers and routes
5. **Build frontend wizard** - Create 4-step component
6. **Add middleware** - Implement permission checks
7. **Test thoroughly** - Verify role restrictions work

---

**Need help with Step-by-step implementation? Just say YES and I'll start coding!** ✅
