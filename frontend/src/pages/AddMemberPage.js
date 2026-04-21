import React, { useState } from "react";
import axios from "axios";

const initialState = {
  name: "",
  role: "",
  email: "",
  phone: "",
  department: "",
  bio: "",
};

function AddMemberPage() {
  const [formData, setFormData] = useState(initialState);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required.";
    if (!formData.role.trim()) errs.role = "Role is required.";
    if (!formData.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Enter a valid email address.";
    }
    if (formData.phone && !/^\d{10}$/.test(formData.phone.replace(/\s+/g, ""))) {
      errs.phone = "Phone must be 10 digits.";
    }
    return errs;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setApiError("");

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (image) data.append("image", image);

    try {
      await axios.post("/api/members", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess("✅ Member added successfully!");
      setFormData(initialState);
      setImage(null);
      setPreview(null);
    } catch (err) {
      setApiError(err.response?.data?.message || "❌ Failed to add member. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Add New Member</h1>
        <p>Fill in the form below to register a new team member.</p>
        <div className="divider"></div>
      </div>

      <div className="form-card">
        {success && <div className="success-toast">{success}</div>}
        {apiError && <div className="error-toast">{apiError}</div>}

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* Profile Photo */}
          <div className="form-group">
            <label>Profile Photo</label>
            <div className="image-preview-container">
              {preview ? (
                <img src={preview} alt="Preview" className="image-preview" />
              ) : (
                <div className="image-placeholder">👤</div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ flex: 1 }}
              />
            </div>
          </div>

          {/* Name & Role */}
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Arjun Sharma"
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Role *</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
              />
              {errors.role && <span className="error-msg">{errors.role}</span>}
            </div>
          </div>

          {/* Email & Phone */}
          <div className="form-row">
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. arjun@srmist.edu.in"
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
              />
              {errors.phone && <span className="error-msg">{errors.phone}</span>}
            </div>
          </div>

          {/* Department */}
          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g. Computer Science & Engineering"
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label>Short Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write a short introduction about this team member..."
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Saving..." : "➕ Add Member"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddMemberPage;
