import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [memberCount, setMemberCount] = useState(0);

  useEffect(() => {
    axios
      .get("/api/members")
      .then((res) => setMemberCount(res.data.count || 0))
      .catch(() => setMemberCount(0));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge">🎓 SRM Institute of Science and Technology</div>
        <h1>
          Welcome to <br />
          <span>TEAM YELLOVE</span>
        </h1>
        <p>
          Student Team Members Management Application — Add, view, and explore your
          team's talented members all in one place.
        </p>
        <div className="hero-buttons">
          <Link to="/add-member" className="btn btn-primary">
            ➕ Add Member
          </Link>
          <Link to="/members" className="btn btn-secondary">
            👥 View Members
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-number">{memberCount}</div>
          <div className="stat-label">Team Members</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1</div>
          <div className="stat-label">Active Team</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">MERN</div>
          <div className="stat-label">Tech Stack</div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2>What You Can Do</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">➕</div>
            <h3>Add Members</h3>
            <p>Register new team members with their photo, role, and contact details.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>View All Members</h3>
            <p>Browse all team members in a clean card layout with their profile photos.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Member Details</h3>
            <p>Click any member to view their full profile and contact information.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🗄️</div>
            <h3>MongoDB Storage</h3>
            <p>All data persisted securely in MongoDB with RESTful API endpoints.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
