import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar p-3" style={{ width: "220px", backgroundColor: "#f0f0f0", minHeight: "100vh" }}>
      <h5>Dashboard</h5>
      <ul className="list-unstyled mt-4">
         <li>
          <NavLink
            to="/"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Login
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/logout"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Logout
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/liked-plots"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Likes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/bookmarked-plots"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Bookmarks
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/userplots"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            My Properties
          </NavLink>
        </li>
         <li>
          <NavLink
            to="/add-plot-location"
            className={({ isActive }) => `d-block py-2 text-decoration-none ${isActive ? 'fw-bold text-primary' : 'text-dark'}`}
          >
            Add plot
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
