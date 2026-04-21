import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMembers = () => {
    setLoading(true);
    axios
      .get("/api/members")
      .then((res) => {
        setMembers(res.data.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load members. Make sure the backend is running.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete member "${name}"?`)) return;
    try {
      await axios.delete(`/api/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch {
      alert("Failed to delete member.");
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading team members...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Team Members</h1>
        <p>{members.length} member{members.length !== 1 ? "s" : ""} in TEAM YELLOVE</p>
        <div className="divider"></div>
      </div>

      {error && <div className="error-toast">{error}</div>}

      {members.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <p>No members yet. Be the first to join!</p>
          <Link to="/add-member" className="btn btn-primary">
            ➕ Add First Member
          </Link>
        </div>
      ) : (
        <div className="members-grid">
          {members.map((member) => (
            <div key={member._id} className="member-card">
              <div className="member-card-top">
                {member.image ? (
                  <img
                    src={`http://localhost:5000/uploads/${member.image}`}
                    alt={member.name}
                    className="member-card-avatar"
                  />
                ) : (
                  <div className="avatar-placeholder">👤</div>
                )}
              </div>
              <div className="member-card-body">
                <h3>{member.name}</h3>
                <div className="role-badge">{member.role}</div>
                <div className="member-email">✉️ {member.email}</div>
                <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                  <Link to={`/members/${member._id}`} className="btn btn-secondary" style={{ padding: "8px 18px", fontSize: "13px" }}>
                    🔍 View Details
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(member._id, member.name)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMembersPage;
