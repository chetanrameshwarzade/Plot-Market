import React, { useState, useEffect } from "react";
import {
  Nav,
  Navbar,
  NavbarBrand,
  NavItem,
  NavLink,
  NavbarToggler,
  Collapse,
  Badge
} from "reactstrap";
import { CgProfile } from "react-icons/cg";
import { FaHome } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    setIsLoggedIn(!!token);
    setUserRole(role);
  }, []);

  const toggle = () => setIsOpen(!isOpen);

  const handleDashboardRedirect = () => {
    if (!isLoggedIn) {
      toast.warning("Please login first");
      navigate("/login");
      return;
    }

    if (userRole === "ADMIN") {
      navigate("/admin-dashboard/plots");
    } else {
      navigate("/userdashboard");
    }
  };

  const handleNavigation = (path) => {
    if (!isLoggedIn && ["/add-plot-location", "/liked-plots", "/bookmarked-plots", "/userplots"].includes(path)) {
      toast.warning("Please login to access this feature");
      navigate("/login");
      return;
    }
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserRole(null);
    toast.success("Logged out successfully!");
    navigate("/");
  };

  return (
    <Navbar
      color="dark"
      dark
      expand="md"
      className="w-100 shadow-sm"
      style={{
        margin: 0,
        padding: "0 1rem",
        borderRadius: 0,
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <NavbarBrand href="/" style={{ marginLeft: "0", fontWeight: "bold" }}>
        🏘️ PlotMarket
      </NavbarBrand>

      <NavbarToggler onClick={toggle} />
      <Collapse isOpen={isOpen} navbar>
        <Nav className="me-auto ms-3" navbar>
          <NavItem>
            <NavLink href="/" style={{ cursor: "pointer" }}>
              <FaHome className="me-1" /> Home
            </NavLink>
          </NavItem>

          {isLoggedIn && (
            <>
              <NavItem>
                <NavLink href="#" onClick={handleDashboardRedirect} style={{ cursor: "pointer" }}>
                  📊 Dashboard
                </NavLink>
              </NavItem>
            </>
          )}
        </Nav>

        <Nav className="ms-auto" navbar>
          {isLoggedIn ? (
            <>
              <NavItem className="d-flex align-items-center me-3">
                <span className="text-light">
                  {userRole === "ADMIN" && <Badge color="warning" className="ms-1">Admin</Badge>}
                </span>
              </NavItem>
              <NavItem>
                <NavLink href="#" onClick={handleLogout} style={{ cursor: "pointer" }}>
                  🚪 Logout
                </NavLink>
              </NavItem>
            </>
          ) : (
            <>
              <NavItem>
                <NavLink href="/login" style={{ cursor: "pointer" }}>
                  <CgProfile size={20} className="me-1" /> Login
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink href="/register" style={{ cursor: "pointer" }}>
                  📝 Register
                </NavLink>
              </NavItem>
            </>
          )}
        </Nav>
      </Collapse>
    </Navbar>
  );
};

export default Header;
