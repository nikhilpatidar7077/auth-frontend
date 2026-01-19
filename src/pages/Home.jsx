import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css"; // Import CSS

const HomePage = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    // Navigate to jobs page with query params (demo)
    navigate(`/jobs?keyword=${keyword}&location=${location}`);
  };

  const categories = ["IT Jobs", "Internships", "Fresher Jobs", "Remote Jobs"];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <a
          className="navbar-brand fw-bold text-primary"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          JobPortal
        </a>
        <ul className="navbar-nav ms-auto gap-3">
          <li className="nav-item" style={{ cursor: "pointer" }}>Jobs</li>
          <li className="nav-item" style={{ cursor: "pointer" }}>Companies</li>
          <li
            className="nav-item text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </li>
          <li
            className="nav-item text-success"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/signup")}
          >
            Register
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <div className="container text-center hero-section">
        <h1 className="fw-bold">Find Your Dream Job</h1>
        <p className="text-muted">Search jobs by skills, location, and experience</p>

        {/* Search Box */}
        <div className="row justify-content-center mt-4">
          <div className="col-md-3 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Job title / keywords"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="col-md-3 mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="col-md-2 mb-2">
            <button className="btn btn-primary w-100" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="d-flex justify-content-center gap-3 mt-5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className="btn btn-outline-primary category-btn"
              onClick={() => navigate(`/jobs?category=${cat}`)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
