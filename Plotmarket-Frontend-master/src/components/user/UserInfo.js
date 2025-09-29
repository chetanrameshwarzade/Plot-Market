import React, { useEffect, useState } from "react";
import axios from "axios";

const UserInfo = () => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = JSON.parse(localStorage.getItem("userId"));
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    const headers = { Authorization: `Bearer ${token}` };

    axios
      .get(`${backendUrl}/users/${userId}`, { headers })
      .then((res) => setUserName(res.data.name))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="text-center my-3">
  <img
    src="https://randomuser.me/api/portraits/men/75.jpg" // Primary image
    onError={(e) => {
      e.target.onerror = null;
      e.target.src = "https://via.placeholder.com/80?text=User"; // Fallback
    }}
    className="rounded-circle shadow-sm"
    width="80"
    height="80"
    alt="User Profile"
    style={{ objectFit: "cover" }}
  />
  <h5 className="mt-2 mb-0">{userName || "John Doe"}</h5>
</div>
  );
};

export default UserInfo;
