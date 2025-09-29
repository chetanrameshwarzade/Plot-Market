import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div style={{ width: "220px", background: "#343a40", color: "#fff", padding: "20px" }}>
      <h3>Admin Panel</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/" style={linkStyle}>Home</Link></li>
        <li><Link to="/logout" style={linkStyle}>Logout</Link></li>
        <li><Link to="/admin-dashboard/plots" style={linkStyle}>Manage Plots</Link></li>
        <li><Link to="/admin-dashboard/plot-types" style={linkStyle}>Manage Plot Types</Link></li>
        <li><Link to="/admin-dashboard/sub-types" style={linkStyle}>Manage Sub Types</Link></li>
      </ul>
    </div>
  );
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  display: "block",
  padding: "10px 0"
};

export default AdminSidebar;
