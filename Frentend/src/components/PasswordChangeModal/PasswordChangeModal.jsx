import React, { useState } from "react";
import Modal from "../UI/Modal/Modal";
import Form from "../Forms/Form";
import FormFields from "../Forms/FormFields";
import FormActions from "../Forms/FormActions";
import TextInput from "../UI/TextInput/TextInput";
import "./PasswordChangeModal.css";

const PasswordChangeModal = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmModal, setConfirmModal] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.currentPassword.trim()) {
      setError("Current password is required");
      return false;
    }
    if (!formData.newPassword.trim()) {
      setError("New password is required");
      return false;
    }
    if (!formData.confirmPassword.trim()) {
      setError("Confirm password is required");
      return false;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    if (formData.newPassword.length < 8) {
      setError("Password must be at least 8 characters long");
      return false;
    }
    if (formData.currentPassword === formData.newPassword) {
      setError("New password cannot be the same as current password");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Show confirmation modal before submitting
    setConfirmModal(true);
  };

  const handleConfirmChange = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:4000/api/password/change",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // Send cookies
          body: JSON.stringify({
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
            confirmPassword: formData.confirmPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      // Show success message
      alert("Password changed successfully!");

      // Reset form
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setConfirmModal(false);

      // Show stay logged in confirmation modal
      showStayLoggedInModal();
    } catch (err) {
      setError(err.message || "Error changing password");
    } finally {
      setLoading(false);
    }
  };

  const showStayLoggedInModal = () => {
    const shouldStayLoggedIn = window.confirm(
      "Do you want to stay logged in?\n\nClick OK to stay logged in, or Cancel to logout."
    );

    if (!shouldStayLoggedIn) {
      // Logout user
      handleLogout();
    } else {
      // Close the password change modal
      onClose();
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:4000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      window.location.href = "/login.html";
    } catch (err) {
      console.error("Logout error:", err);
      window.location.href = "/login.html";
    }
  };

  const handleCancel = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setError("");
    setConfirmModal(false);
    onClose();
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleCancel}
        title="Change Password"
      >
        {error && <div className="password-modal-error">{error}</div>}

        <Form
          onSubmit={handleSubmit}
          className="password-change-form"
        >
          <FormFields columns={1} gap="16px">
            <TextInput
              label="Current Password"
              name="currentPassword"
              type="password"
              value={formData.currentPassword}
              onChange={handleInputChange}
              placeholder="Enter your current password"
              required
            />
            <TextInput
              label="New Password"
              name="newPassword"
              type="password"
              value={formData.newPassword}
              onChange={handleInputChange}
              placeholder="Enter new password (min 8 characters)"
              required
            />
            <TextInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm your new password"
              required
            />
          </FormFields>

          <FormActions
            buttons={[
              {
                label: "Cancel",
                onClick: handleCancel,
                variant: "secondary",
                disabled: loading,
              },
              {
                label: loading ? "Saving..." : "Save",
                onClick: handleSubmit,
                type: "submit",
                variant: "primary",
                disabled: loading,
              },
            ]}
          />
        </Form>
      </Modal>

      {/* Stay Logged In Confirmation Modal */}
      <Modal
        open={confirmModal}
        onClose={() => setConfirmModal(false)}
        title="Confirm Password Change"
      >
        <div className="confirm-modal-content">
          <p>Are you sure you want to change your password?</p>
          <div className="confirm-modal-actions">
            <button
              className="form-btn form-btn-secondary"
              onClick={() => setConfirmModal(false)}
              disabled={loading}
            >
              No, Cancel
            </button>
            <button
              className="form-btn form-btn-primary"
              onClick={handleConfirmChange}
              disabled={loading}
            >
              {loading ? "Processing..." : "Yes, Change Password"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PasswordChangeModal;
