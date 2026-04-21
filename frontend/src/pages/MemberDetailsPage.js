import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

function MemberDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`/api/members/${id}`)
      .then((res) => {
        setMember(res.data.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Member not found or server error.");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete member "${member.name}"?`)) return;
    try {
      await axios.delete(`/api/members/${id}`);
      navigate("/members");
    } catch {
      alert("Failed to delete member.");
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading member details...</p>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="empty-state">
        <div className="empty-icon">❌</div>
        <p>{error || "Member not found."}</p>
        <Link to="/members" className="btn btn-secondary">
          ← Back to Members
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Member Profile</h1>
        <p>Full details for {member.name}</p>
        <div className="divider"></div>
      </div>

      <div className="detail-card">
        {/* Header */}
        <div className="detail-header">
          {member.image ? (
            <img
              src={`http://localhost:5000/uploads/${member.image}`}
              alt={member.name}
              className="detail-avatar"
            />
          ) : (
            <div className="detail-avatar-placeholder">👤</div>
          )}
          <div className="detail-header-info">
            <h2>{member.name}</h2>
            <div className="detail-role">{member.role}</div>
            {member.department && (
              <p style={{ color: "rgba(255,255,255,0.85)", marginTop: "8px", fontSize: "14px" }}>
                🏛️ {member.department}
              </p>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="detail-body">
          <div className="info-grid">
            <div className="info-item">
              <label>Full Name</label>
              <p>{member.name}</p>
            </div>
            <div className="info-item">
              <label>Role</label>
              <p>{member.role}</p>
            </div>
            <div className="info-item">
              <label>Email Address</label>
              <p>{member.email}</p>
            </div>
            <div className="info-item">
              <label>Phone Number</label>
              <p>{member.phone || "Not provided"}</p>
            </div>
            <div className="info-item">
              <label>Department</label>
              <p>{member.department || "Not provided"}</p>
            </div>
            <div className="info-item">
              <label>Member Since</label>
              <p>{new Date(member.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
            </div>
          </div>

          {member.bio && (
            <div className="info-full">
              <label>About</label>
              <p>{member.bio}</p>
            </div>
          )}

          <div className="detail-actions">
            <Link to="/members" className="btn btn-secondary">
              ← Back to Members
            </Link>
            <button className="btn btn-danger" onClick={handleDelete}>
              🗑️ Delete Member
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDetailsPage;
