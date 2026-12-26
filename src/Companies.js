
import React, { useState } from "react";
import "./Companies.css";

const companiesData = [
  {
    id: 1,
    name: "Tech Solutions Pvt. Ltd.",
    category: "IT & Software",
    location: "Noida",
    description: "Software development and IT services company.",
    jobs: ["Web Developer", "Software Tester"],
    website: "https://example.com"
  },
  {
    id: 2,
    name: "Bright Industries",
    category: "Manufacturing",
    location: "Baghpat",
    description: "Manufacturing and production services company.",
    jobs: ["Computer Operator", "Office Assistant"],
    website: "https://example.com"
  },
  {
    id: 3,
    name: "Smart Services",
    category: "Customer Support",
    location: "Meerut",
    description: "Customer support and business services company.",
    jobs: ["Telecaller", "Customer Care Executive"],
    website: "https://example.com"
  }
];

function Companies({ user, onGoHome, onGoLogin }) {

  const [search, setSearch] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);

  const filteredCompanies = companiesData.filter((company) =>
    `${company.name} ${company.category} ${company.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Apply Now button
  const handleApply = (company, jobTitle) => {


    // User login nahi hai
    if (!user) {
      onGoLogin();
      return;
    }

    const role = user.role?.toLowerCase();

    // Sirf Job Seeker apply kar sakta hai
    if (!["user", "candidate", "jobseeker", "job seeker"].includes(role)) {
      alert("Only Job Seekers can apply for jobs.");
      return;
    }

    alert(
      `You selected ${jobTitle} at ${company.name}. Application process will be connected next.`
    );
  };

  return (
    <div className="companies-page">

      {/* Navbar */}
      <nav className="companies-navbar">
        <h2 onClick={onGoHome}>LocalJobs</h2>

        <button onClick={onGoHome}>
          ← Back to Home
        </button>
      </nav>

      {/* Hero Section */}
      <section className="companies-hero">
        <h1>Explore Top Companies</h1>

        <p>
          Discover companies, explore their profiles
          and find your next career opportunity.
        </p>

        <input
          type="text"
          placeholder="Search company, category or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Companies List */}
      <section className="companies-list">

        <h2>Registered Companies</h2>

        <div className="companies-grid">

          {filteredCompanies.map((company) => (

            <div className="company-card" key={company.id}>

              <div className="company-logo">
                🏢
              </div>

              <h3>{company.name}</h3>

              <p className="company-category">
                {company.category}
              </p>

              <p>📍 {company.location}</p>

              <p className="company-description">
                {company.description}
              </p>

              <p className="company-job-count">
                {company.jobs.length} Available Jobs
              </p>

              <button
                className="view-company-btn"
                onClick={() => setSelectedCompany(company)}
              >
                View Details
              </button>

            </div>

          ))}

        </div>

        {filteredCompanies.length === 0 && (
          <p className="no-companies">
            No companies found.
          </p>
        )}

      </section>

      {/* Company Details Popup */}
      {selectedCompany && (

        <div className="company-modal-overlay">

          <div className="company-modal">

            <button
              className="modal-close"
              onClick={() => setSelectedCompany(null)}
            >
              ×
            </button>

            <div className="company-logo">
              🏢
            </div>

            <h2>{selectedCompany.name}</h2>

            <p>{selectedCompany.category}</p>

            <p>📍 {selectedCompany.location}</p>

            <h3>About Company</h3>

            <p>{selectedCompany.description}</p>

            <h3>Available Jobs</h3>

            {selectedCompany.jobs.length > 0 ? (

              selectedCompany.jobs.map((job, index) => (

                <div className="company-job-item" key={index}>

                  <span>{job}</span>

                  <button
                    onClick={() => handleApply(selectedCompany, job)}
                  >
                    Apply Now
                  </button>

                </div>

              ))

            ) : (

              <p>No jobs available currently.</p>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default Companies;
