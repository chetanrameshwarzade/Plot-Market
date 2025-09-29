import React, { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Logout = () => {
  
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      // Show logout message before removing the token
      toast.success("Logged out successfully!", {
        position: "top-center",
        autoClose: 2000,
      });

      // Delay token removal slightly so toast shows correct message
      setTimeout(() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      }, 1000);
    } else {
      toast.info("You are not logged in!", {
        position: "top-center",
        autoClose: 2000,
      });

      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    }
  }, []);

  return <ToastContainer />;
};

export default Logout;
