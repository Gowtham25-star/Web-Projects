import React, { useEffect, useState } from 'react';
import { getDashboard, logoutUser } from '../api';

function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    getDashboard(token)
      .then(res => setMessage(res.data.message))
      .catch(() => setMessage("Access denied"));
  }, []);

  const handleLogout = () => {
    logoutUser();
    window.location.href = "/login";
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to your dashboard!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
