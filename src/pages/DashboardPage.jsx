import React from "react";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <a className="navbar-brand fw-bold text-primary">JobPortal</a>
        <ul className="navbar-nav ms-auto gap-3">
          <li className="nav-item" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>Home</li>
          <li className="nav-item" style={{ cursor: "pointer" }}>Jobs</li>
          <li className="nav-item" style={{ cursor: "pointer" }}>Companies</li>
          <li className="nav-item text-danger" style={{ cursor: "pointer" }} onClick={handleLogout}>Logout</li>
        </ul>
      </nav>

      {/* Dashboard Hero */}
      <div className="container mt-5">
        <h2 className="fw-bold mb-4">Welcome to Your Dashboard</h2>
        <div className="row g-4">
          <div className="col-md-3 col-sm-6">
            <div className="card shadow-sm p-3 text-center">
              <h5>Applied Jobs</h5>
              <p className="display-6 fw-bold">12</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="card shadow-sm p-3 text-center">
              <h5>Saved Jobs</h5>
              <p className="display-6 fw-bold">8</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="card shadow-sm p-3 text-center">
              <h5>Profile Completeness</h5>
              <p className="display-6 fw-bold">75%</p>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div className="card shadow-sm p-3 text-center">
              <h5>Notifications</h5>
              <p className="display-6 fw-bold">3</p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="mb-3">Quick Links</h4>
          <div className="d-flex gap-3 flex-wrap">
            <button className="btn btn-outline-primary" onClick={() => navigate("/jobs")}>Browse Jobs</button>
            <button className="btn btn-outline-success" onClick={() => navigate("/profile")}>Edit Profile</button>
            <button className="btn btn-outline-warning" onClick={() => navigate("/applications")}>My Applications</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
