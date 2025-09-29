import React from "react";
import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

// Auth Components
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Logout from "./components/auth/Logout";

// Admin Components
import AdminRoute from "./components/admin/AdminRoute";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminPlotDetails from "./components/admin/AdminPlotDetails";
import RejectPlotReason from "./components/admin/RejectPlotReason";

// User Components
import UserDashboard from "./components/user/Userdashboard";
import LikedPlots from "./components/user/LikedPlots";
import BookmarkedPlots from "./components/user/BookmarkedPlots";
import FilteredPlotList from "./components/user/FilteredPlotList";

// Plot Components
import PlotType from "./components/plots/PlotType";
import SubType from "./components/plots/SubType";
import AddPlotWithLocation from "./components/plots/AddPlotWithLocation";
import PlotDetails from "./components/plots/PlotDetails";
import PlotFilterComponent from "./components/plots/PlotFilterComponent";
import Compare from "./components/plots/Compare";
import AllPlots from "./components/plots/AllPlots";
import EditPlot from "./components/plots/EditPlot";

// Common Components
import NotAuthorized from "./components/common/NotAuthorized";

// Pages
import HomePage1 from "./pages/HomePage";

function App() {
  return (
    <div style={styles.appContainer}>  {/* Make the App flex column */}
      <BrowserRouter>
        <div style={styles.contentWrapper}> {/* Content area with flex: 1 */}
          <Routes>
            <Route path="/" element={<HomePage1 />} />
            <Route path="/userplots" element={<AllPlots />} />
            <Route path='/userdashboard' element={<UserDashboard />} />
            <Route path='/filter' element={<PlotFilterComponent />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path="/plot-type" element={<PlotType />} />
            <Route path="/sub-type" element={<SubType />} />
            <Route path="/add-plot-location" element={<AddPlotWithLocation />} />
            <Route path="/plots/:id" element={<PlotDetails />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/liked-plots" element={<LikedPlots />} />
            <Route path="/bookmarked-plots" element={<BookmarkedPlots />} />
            <Route path="/compare"
              element={localStorage.getItem("token") ? <Compare /> : <Navigate to="/login" />}
            />
            <Route path="/admin/plots/:id" element={<AdminPlotDetails />} />
            <Route path="/admin/reject/:id" element={<RejectPlotReason />} />
            <Route path="/edit-plot/:plotId" element={<EditPlot />} />
            <Route path="/plots" element={<FilteredPlotList />} />
            <Route
              path="/admin-dashboard/*"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route path="/not-authorized" element={<NotAuthorized />} />
          </Routes>
        </div>

        {/* Global Toast Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          style={{ zIndex: 9999 }}
        />
      </BrowserRouter>
    </div>
  );
}

const styles = {
  appContainer: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh", // Full height of viewport
  },
  contentWrapper: {
    flex: 1, // Make Routes area flexible (pushes footer down if not enough content)
  },
};

export default App;
