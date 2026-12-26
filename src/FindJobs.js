
import React, { useState } from "react";
import "./FindJobs.css";

const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Noida",
    category: "IT",
    type: "Full Time",
    salary: "₹15,000 - ₹25,000/month",
    experience: "Fresher",
    description: "HTML, CSS, JavaScript aur React ki basic knowledge honi chahiye.",
    website: "https://example.com"
  },
  {
    id: 2,
    title: "Data Entry Operator",
    company: "Smart Services",
    location: "Baghpat",
    category: "Data Entry",
    type: "Part Time",
    salary: "₹8,000 - ₹12,000/month",
    experience: "Fresher",
    description: "Typing aur MS Excel ki basic knowledge honi chahiye.",
    website: "https://example.com"
  },
  {
    id: 3,
    title: "Sales Executive",
    company: "Bright Marketing",
    location: "Meerut",
    category: "Sales",
    type: "Full Time",
    salary: "₹12,000 - ₹18,000/month",
    experience: "0-1 Year",
    description: "Communication skills aur customer handling ki knowledge honi chahiye.",
    website: "https://example.com"
  },
  {
    id: 4,
    title: "Digital Marketing Intern",
    company: "Digital World",
    location: "Noida",
    category: "Marketing",
    type: "Internship",
    salary: "₹5,000 - ₹8,000/month",
    experience: "Fresher",
    description: "Social media aur digital marketing mein interest hona chahiye.",
    website: "https://example.com"
  },
  {
    id: 5,
    title: "Computer Operator",
    company: "Easy Office",
    location: "Baghpat",
    category: "IT",
    type: "Full Time",
    salary: "₹10,000 - ₹15,000/month",
    experience: "Fresher",
    description: "Computer, MS Word aur Excel ki knowledge honi chahiye.",
    website: "https://example.com"
  }
];
function FindJobs({
  user,
  onGoHome,
  onGoLogin,
  initialSearch,
  initialLocation
}) {
  const [search, setSearch] = useState(initialSearch || "");
  const [location, setLocation] = useState(initialLocation || "");
  const [category, setCategory] = useState("");
  const [jobType, setJobType] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = jobsData.filter((job) => {
    return (
      (job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase())) &&
      job.location.toLowerCase().includes(location.toLowerCase()) &&
      (category === "" || job.category === category) &&
      (jobType === "" || job.type === jobType)
    );
  });

  const handleApplyNow = (job) => {
    if (!user) {
      alert("Please login first to view job details.");
      onGoLogin();
      return;
    }

    setSelectedJob(job);
  };

  const handleCompanyApply = () => {
    if (selectedJob) {
      window.open(selectedJob.website, "_blank", "noopener,noreferrer");
    }
  };

  const resetFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("");
    setJobType("");
  };

  return (
    <div className="findjobs-page">

      <nav className="fj-navbar">
        <h2 onClick={onGoHome}>LocalJobs</h2>

        <div className="fj-nav-links">
          <span onClick={onGoHome}>Home</span>
          <span className="active">Find Jobs</span>

          <span onClick={() => {
            if (user) {
              alert("You are already logged in!");
            } else {
              onGoLogin();
            }
          }}>
            {user ? "Already Logged In" : "Login"}
          </span>
        </div>
      </nav>

      <section className="fj-hero">
        <h1>Find Your Perfect Job</h1>
        <p>Discover the best job opportunities near your location.</p>
      </section>

      <section className="fj-search-section">

        <div className="fj-search-box">

          <div className="fj-field">
            <label>Search Job</label>
            <input
              type="text"
              placeholder="Job title or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="fj-field">
            <label>Location</label>
            <input
              type="text"
              placeholder="Enter city or area..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="fj-field">
            <label>Job Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="IT">IT</option>
              <option value="Data Entry">Data Entry</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div className="fj-field">
            <label>Job Type</label>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <button className="fj-reset-btn" onClick={resetFilters}>
            Reset
          </button>

        </div>
      </section>

      <section className="fj-results">

        <div className="fj-results-heading">
          <div>
            <h2>Available Jobs</h2>
            <p>{filteredJobs.length} jobs found for you</p>
          </div>
        </div>

        <div className="fj-job-list">

          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div className="fj-job-card" key={job.id}>

                <div className="fj-company-icon">
                  {job.company.charAt(0)}
                </div>

                <div className="fj-job-info">
                  <h3>{job.title}</h3>
                  <p className="fj-company">{job.company}</p>

                  <div className="fj-job-tags">
                    <span>📍 {job.location}</span>
                    <span>💼 {job.type}</span>
                    <span>📂 {job.category}</span>
                  </div>

                  <p className="fj-salary">{job.salary}</p>
                  <p className="fj-experience">
                    Experience: {job.experience}
                  </p>
                </div>

                <button
                  className="fj-apply-btn"
                  onClick={() => handleApplyNow(job)}
                >
                  Apply Now →
                </button>

              </div>
            ))
          ) : (
            <div className="fj-no-jobs">
              <h3>No Jobs Found!</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={resetFilters}>Clear Filters</button>
            </div>
          )}

        </div>
      </section>

      {selectedJob && (
        <div className="fj-modal-overlay">
          <div className="fj-modal">

            <button
              className="fj-close"
              onClick={() => setSelectedJob(null)}
            >
              ×
            </button>

            <h2>{selectedJob.title}</h2>
            <h4>{selectedJob.company}</h4>

            <div className="fj-modal-details">
              <p><strong>Location:</strong> {selectedJob.location}</p>
              <p><strong>Category:</strong> {selectedJob.category}</p>
              <p><strong>Job Type:</strong> {selectedJob.type}</p>
              <p><strong>Salary:</strong> {selectedJob.salary}</p>
              <p><strong>Experience:</strong> {selectedJob.experience}</p>
            </div>

            <h3>Job Description</h3>
            <p>{selectedJob.description}</p>

            <button
              className="fj-website-btn"
              onClick={handleCompanyApply}
            >
              Apply on Company Website →
            </button>

            <p className="fj-note">
              You will be redirected to the company's website.
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default FindJobs;
