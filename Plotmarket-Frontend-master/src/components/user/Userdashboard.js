import React, { useEffect } from "react";
import Footer from "../common/Footer";
import AllPlots from "../plots/AllPlots";
import Sidebar from "./Sidebar";
import UserInfo from "./UserInfo";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);
  return (
    <>

      {/* Layout */}
      <div className="d-flex">
        {/* Sidebar */}
        <div style={{ width: "250px" }}>
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-grow-1">
          <div className="container py-4">
            <UserInfo />
            <AllPlots />
          </div>
        </div>
      </div>

      {/* Optional Footer */}
      <Footer /> 
    </>
  );
};

export default UserDashboard;
