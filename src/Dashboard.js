
import React, { useState, useEffect } from "react";

function Dashboard({ user, authToken, onLogout, onGoHome }) {
  const role = user?.role?.toLowerCase();

  const isAdmin = role === "admin";
  const isEmployer = role === "employer";

  const [section, setSection] = useState("home");
  // Job Seeker Profile States
  const [profile, setProfile] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    education: "",
    skills: ""
  });

  const [profileLoading, setProfileLoading] = useState(false);
  // Resume Upload State
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [uploadedResume, setUploadedResume] = useState("");
  useEffect(() => {
    if (user?.id) {
      fetch(`http://localhost:5000/api/auth/profile/${user.id}`)
        .then(response => {
          if (!response.ok) {
            throw new Error("Profile loading failed");
          }
          return response.json();
        })
        .then(data => {
          setUploadedResume(data.resume || "");
          setProfile({
            name: data.name || "",
            phone: data.phone || "",
            address: data.address || "",
            education: data.education || "",
            skills: data.skills || ""
          });
        })
        .catch(error => {
          console.log("Profile Error:", error);
        });
    }
  }, [user?.id]);
  // Load Pending Employer Requests
  useEffect(() => {
    if (user?.role?.toLowerCase() !== "admin" || !authToken) {
      return;
    }

    setRequestsLoading(true);

    fetch("http://localhost:5000/api/auth/pending-employers", {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load employer requests");
        }

        return response.json();
      })
      .then(data => {
        setRequests(data);
      })
      .catch(error => {
        console.log("Employer Requests Error:", error);
        alert("Employer requests could not be loaded.");
      })
      .finally(() => {
        setRequestsLoading(false);
      });

  }, [user?.role, authToken]);

  // Companies list

  const [companies, setCompanies] = useState([]);

  // Employer requests (demo data)
  // Employer requests from database
  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);

  // Add company form
  const [companyName, setCompanyName] = useState("");
  const [companyLocation, setCompanyLocation] = useState("");
  const [companyCategory, setCompanyCategory] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  // Employer company request form
  const [requestName, setRequestName] = useState("");
  const [requestLocation, setRequestLocation] = useState("");
  const [requestCategory, setRequestCategory] = useState("");

  // Add company
  const handleAddCompany = (e) => {
    e.preventDefault();

    const newCompany = {
      id: Date.now(),
      name: companyName,
      location: companyLocation,
      category: companyCategory,
      description: companyDescription,
      website: companyWebsite
    };

    setCompanies([...companies, newCompany]);

    setCompanyName("");
    setCompanyLocation("");
    setCompanyCategory("");
    setCompanyDescription("");
    setCompanyWebsite("");

    alert("Company added successfully!");
    setSection("companies");
  };

  // Employer sends company request
  const handleRequest = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      name: requestName,
      location: requestLocation,
      category: requestCategory,
      status: "Pending"
    };

    setRequests([...requests, newRequest]);

    setRequestName("");
    setRequestLocation("");
    setRequestCategory("");

    alert("Company request submitted to Admin!");
    setSection("home");
  };

  // Approve / Reject request
  const updateRequest = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/update-employer-status/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`
          },
          body: JSON.stringify({
            status: status.toLowerCase()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Status update failed");
        return;
      }

      setRequests(prevRequests =>
        prevRequests.filter(request => request.employer_id !== id)
      );

      alert(data.message);
    }
    catch (error) {
      console.log("Update Error:", error);
      alert("Server connection failed");
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    background: "#f4f6fb",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  };

  const cardStyle = {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
    marginBottom: "18px"
  };

  const buttonStyle = {
    padding: "10px 16px",
    border: "none",
    borderRadius: "7px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    margin: "5px"

  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "8px 0 15px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    boxSizing: "border-box"
  };

  const menuButton = (name, label) => (
    <button
      style={buttonStyle}
      onClick={() => setSection(name)}
    >
      {label}
    </button>
  );

  return (
    <div style={pageStyle}>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px"
      }}>
        <h1>LocalJobs Dashboard</h1>

        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          marginLeft: "auto"
        }}>
          <button style={buttonStyle} onClick={onGoHome}>
            ← Back to Home
          </button>

          <button
            style={{ ...buttonStyle, background: "#dc2626" }}
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={cardStyle}>
        <h2>Welcome, {user?.name}!</h2>
        <p>Username: {user?.username}</p>
        <p>Email: {user?.email}</p>
        <p>Account Type: {user?.role}</p>
      </div>

      {/* ADMIN DASHBOARD */}

      {isAdmin && (
        <>
          <h2>Admin Dashboard</h2>

          {menuButton("home", "Dashboard Home")}
          {menuButton("addCompany", "Add Company")}
          {menuButton("companies", "Manage Companies")}
          {menuButton("requests", "Employer Requests")}

          {section === "home" && (
            <div style={cardStyle}>
              <h3>Admin Panel</h3>
              <p>Welcome to the LocalJobs Admin Dashboard.</p>
              <p>Manage companies and verify employer requests.</p>
              <p>Total Companies Added: {companies.length}</p>
              <p>
                Pending Requests:{" "}
                {requests.filter(r => r.approval_status === "pending").length}
              </p>
            </div>
          )}

          {section === "addCompany" && (
            <div style={cardStyle}>
              <h2>Add New Company</h2>

              <form onSubmit={handleAddCompany}>
                <label>Company Name</label>
                <input
                  style={inputStyle}
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  required
                />

                <label>Company Location</label>
                <input
                  style={inputStyle}
                  value={companyLocation}
                  onChange={e => setCompanyLocation(e.target.value)}
                  required
                />

                <label>Company Category</label>
                <input
                  style={inputStyle}
                  value={companyCategory}
                  onChange={e => setCompanyCategory(e.target.value)}
                  required
                />

                <label>Company Description</label>
                <textarea
                  style={inputStyle}
                  value={companyDescription}
                  onChange={e => setCompanyDescription(e.target.value)}
                  required
                />

                <label>Company Website</label>
                <input
                  style={inputStyle}
                  type="url"
                  value={companyWebsite}
                  onChange={e => setCompanyWebsite(e.target.value)}
                  placeholder="https://example.com"
                />

                <button style={buttonStyle} type="submit">
                  Add Company
                </button>
              </form>
            </div>
          )}

          {section === "companies" && (
            <div style={cardStyle}>
              <h2>Manage Companies</h2>

              {companies.length === 0 ? (
                <p>No companies added yet.</p>
              ) : (
                companies.map(company => (
                  <div
                    key={company.id}
                    style={{
                      ...cardStyle,
                      border: "1px solid #ddd"
                    }}
                  >
                    <h3>{company.name}</h3>
                    <p>Location: {company.location}</p>
                    <p>Category: {company.category}</p>
                    <p>{company.description}</p>
                    <p>Website: {company.website}</p>
                  </div>
                ))
              )}
            </div>
          )}
          {section === "requests" && (
            <div style={cardStyle}>
              <h2>Employer Company Requests</h2>

              {requestsLoading && <p>Loading employer requests...</p>}

              {!requestsLoading && requests.length === 0 && (
                <p>No pending employer requests.</p>
              )}

              {requests.map(request => (
                <div
                  key={request.employer_id}
                  style={{
                    ...cardStyle,
                    border: "1px solid #ddd"
                  }}
                >
                  <h3>{request.company_name}</h3>

                  <p>Contact Person: {request.name}</p>
                  <p>Username: {request.username}</p>
                  <p>Email: {request.email}</p>
                  <p>Company Email: {request.company_email}</p>
                  <p>Designation: {request.designation}</p>
                  <p>Location: {request.address}</p>
                  <p>Phone: {request.phone}</p>
                  <p>Business ID: {request.business_id}</p>
                  <p>Website: {request.website || "Not provided"}</p>

                  <p>
                    Status: <b>{request.approval_status}</b>
                  </p>

                  {request.approval_status === "pending" && (
                    <>
                      <button
                        onClick={() =>
                          updateRequest(request.employer_id, "Approved")
                        }
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateRequest(request.employer_id, "Rejected")
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* EMPLOYER DASHBOARD */}

      {isEmployer && (
        <>
          <h2>Employer Dashboard</h2>

          {menuButton("home", "Dashboard Home")}
          {menuButton("submitRequest", "Submit Company Details")}

          {section === "home" && (
            <div style={cardStyle}>
              <h3>Employer Options</h3>
              <p>Submit your company details for Admin verification.</p>
              <p>Post new jobs.</p>
              <p>View job applicants.</p>
              <p>Manage applications.</p>
            </div>
          )}

          {section === "submitRequest" && (
            <div style={cardStyle}>
              <h2>Submit Company Details</h2>

              <form onSubmit={handleRequest}>
                <label>Company Name</label>
                <input
                  style={inputStyle}
                  value={requestName}
                  onChange={e => setRequestName(e.target.value)}
                  required
                />

                <label>Company Location</label>
                <input
                  style={inputStyle}
                  value={requestLocation}
                  onChange={e => setRequestLocation(e.target.value)}
                  required
                />

                <label>Company Category</label>
                <input
                  style={inputStyle}
                  value={requestCategory}
                  onChange={e => setRequestCategory(e.target.value)}
                  required
                />

                <button style={buttonStyle} type="submit">
                  Submit for Verification
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {/* JOB SEEKER DASHBOARD */}

      {!isAdmin && !isEmployer && (
        <>
          <h2>Job Seeker Dashboard</h2>
          {menuButton("profile", "Complete Your Profile")}
          {menuButton("resume", "Upload Resume")}

          <div style={cardStyle}>
            <h3>Job Seeker Options</h3>
            <p>Complete your profile.</p>
            <p>Search and apply for jobs.</p>
            <p>View applied jobs.</p>
            <p>Track application status.</p>
          </div>
          {section === "profile" && (
            <div style={cardStyle}>
              <h2>Complete Your Profile</h2>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  try {
                    setProfileLoading(true);

                    const response = await fetch(
                      `http://localhost:5000/api/auth/profile/${user.id}`,
                      {
                        method: "PUT",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify(profile)
                      }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                      alert(data.message || "Profile update failed");
                      return;
                    }

                    alert("Profile updated successfully!");
                  }
                  catch (error) {
                    alert("Server connection failed");
                  }
                  finally {
                    setProfileLoading(false);
                  }
                }}
              >
                <label>Full Name</label>
                <input
                  style={inputStyle}
                  value={profile.name}
                  onChange={e => setProfile({
                    ...profile,
                    name: e.target.value
                  })}
                  required
                />

                <label>Phone Number</label>
                <input
                  style={inputStyle}
                  value={profile.phone}
                  onChange={e => setProfile({
                    ...profile,
                    phone: e.target.value
                  })}
                  required
                />

                <label>Address</label>
                <input
                  style={inputStyle}
                  value={profile.address}
                  onChange={e => setProfile({
                    ...profile,
                    address: e.target.value
                  })}
                  required
                />

                <label>Education</label>
                <input
                  style={inputStyle}
                  value={profile.education}
                  onChange={e => setProfile({
                    ...profile,
                    education: e.target.value
                  })}
                  required
                />

                <label>Skills</label>
                <textarea
                  style={inputStyle}
                  value={profile.skills}
                  onChange={e => setProfile({
                    ...profile,
                    skills: e.target.value
                  })}
                  required
                />

                <button style={buttonStyle} type="submit">
                  {profileLoading ? "Saving..." : "Save Profile"}
                </button>
              </form>
            </div>
          )}
          {section === "resume" && (
            <div style={cardStyle}>
              <h2>Upload Your Resume</h2>
              {uploadedResume ? (
                <div style={{ marginBottom: "20px" }}>
                  <p><b>Previously Uploaded Resume:</b></p>

                  <p>{uploadedResume}</p>

                  <a
                    href={`http://localhost:5000/uploads/${uploadedResume}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Resume
                  </a>
                </div>
              ) : (
                <p>No resume uploaded yet.</p>
              )}

              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  if (!resumeFile) {
                    alert("Please select a PDF file");
                    return;
                  }

                  try {
                    setResumeLoading(true);

                    const formData = new FormData();
                    formData.append("resume", resumeFile);

                    const response = await fetch(
                      `http://localhost:5000/api/auth/resume/${user.id}`,
                      {
                        method: "POST",
                        body: formData
                      }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                      alert(data.message || "Upload failed");
                      return;
                    }

                    alert("Resume uploaded successfully!");
                  }
                  catch (error) {
                    alert("Server connection failed");
                  }
                  finally {
                    setResumeLoading(false);
                  }
                }}
              >
                <label>Select Resume (PDF only)</label>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  required
                />

                <br /><br />

                <button style={buttonStyle} type="submit">
                  {resumeLoading ? "Uploading..." : "Upload Resume"}
                </button>
              </form>
            </div>
          )}
        </>
      )}

    </div>
  );
}

export default Dashboard;
