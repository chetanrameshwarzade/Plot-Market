import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import PlotType from "../plots/PlotType";
import SubType from "../plots/SubType";
import AdminAllPlots from "./AdminPlots";

const AdminDashboard = () => {
  return (
    <>

      {/* Sidebar + Content Layout */}
      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content Area */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="plot-types" element={<PlotType />} />
            <Route path="sub-types" element={<SubType />} />
            <Route path="plots" element={<AdminAllPlots />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
