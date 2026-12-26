
import React, { useState } from "react";
import "./Signup.css";

function Signup({ onGoLogin, onGoHome }) {
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    education: "",
    skills: "",
    companyName: "",
    companyEmail: "",
    designation: "",
    website: "",
    businessId: "",
    inviteCode: ""
  });

  const [resume, setResume] = useState(null);

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSignup = async (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select an account type.");
      return;
    }

    if (role === "admin") {
      alert("Admin access requires a separate authorization process.");
      return;
    }

    const signupData = {
      name: form.name,
      username: form.username,
      email: role === "employer" ? form.companyEmail : form.email,
      password: form.password,
      role: role === "candidate" ? "user" : "employer",

      ...(role === "employer" && {
        companyName: form.companyName,
        companyEmail: form.companyEmail,
        designation: form.designation,
        website: form.website,
        businessId: form.businessId,
        phone: form.phone,
        address: form.address
      })
    };
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(signupData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed.");
        return;
      }

      alert(data.message || "Signup successful!");

      onGoLogin();
    }
    catch (error) {
      alert("Server connection failed. Please try again.");
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-header">
        <h2>LocalJobs</h2>
        <button type="button" onClick={onGoHome}>
          ← Back to Home
        </button>
      </div>

      <div className="signup-container">

        <div className="signup-heading">
          <h1>Create Your Account</h1>
          <p>Join LocalJobs and find new opportunities.</p>
        </div>

        <div className="role-options">

          <button
            type="button"
            className={role === "candidate" ? "role-card active" : "role-card"}
            onClick={() => setRole("candidate")}
          >
            <span>👤</span>
            <h3>Job Seeker</h3>
            <p>Find jobs and apply online</p>
          </button>

          <button
            type="button"
            className={role === "employer" ? "role-card active" : "role-card"}
            onClick={() => setRole("employer")}
          >
            <span>🏢</span>
            <h3>Employer</h3>
            <p>Post jobs and find candidates</p>
          </button>
        </div>

        {role && (
          <form className="signup-form" onSubmit={handleSignup}>

            <h2>
              {role === "candidate" && "Job Seeker Registration"}
              {role === "employer" && "Employer Registration"}
              {role === "admin" && "Admin Authorization"}
            </h2>

            {role === "admin" ? (
              <>
                <p className="admin-note">
                  Admin accounts can only be created using
                  an invitation issued by an existing authorized admin.
                </p>

                <label>Admin Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter authorized email"
                  value={form.email}
                  onChange={updateField}
                  required
                />

                <label>Invitation Code</label>
                <input
                  name="inviteCode"
                  type="password"
                  placeholder="Enter invitation code"
                  value={form.inviteCode}
                  onChange={updateField}
                  required
                />

                <label>Password</label>
                <input
                  name="password"
                  type="password"
                  placeholder="Create password"
                  value={form.password}
                  onChange={updateField}
                  required
                  minLength={8}
                />
              </>
            ) : (
              <>
                <div className="signup-grid">

                  {role === "candidate" ? (
                    <>
                      <div>
                        <label>Full Name</label>
                        <input name="name" placeholder="Your full name"
                          value={form.name} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Username</label>
                        <input name="username" placeholder="Choose username"
                          value={form.username} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Email</label>
                        <input name="email" type="email" placeholder="Your email"
                          value={form.email} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Phone</label>
                        <input name="phone" type="tel" placeholder="Phone number"
                          value={form.phone} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Education</label>
                        <input name="education" placeholder="Your qualification"
                          value={form.education} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Skills</label>
                        <input name="skills" placeholder="e.g. React, Excel"
                          value={form.skills} onChange={updateField} required />
                      </div>

                      <div className="full-width">
                        <label>Address / Preferred Job Area</label>
                        <input name="address" placeholder="Enter your area or city"
                          value={form.address} onChange={updateField} required />
                      </div>

                      <div className="full-width">
                        <label>Upload Resume (PDF)</label>
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          onChange={(e) => setResume(e.target.files[0])}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label>Contact Person Name</label>
                        <input name="name" placeholder="Your name"
                          value={form.name} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Username</label>
                        <input name="username" placeholder="Choose username"
                          value={form.username} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Company Name</label>
                        <input name="companyName" placeholder="Registered company name"
                          value={form.companyName} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Official Company Email</label>
                        <input name="companyEmail" type="email"
                          placeholder="Company email"
                          value={form.companyEmail} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Your Work Designation</label>
                        <input name="designation" placeholder="HR / Recruiter / Owner"
                          value={form.designation} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Company Website</label>
                        <input name="website" type="url" placeholder="https://..."
                          value={form.website} onChange={updateField} />
                      </div>

                      <div>
                        <label>Business Registration ID</label>
                        <input name="businessId" placeholder="Business registration reference"
                          value={form.businessId} onChange={updateField} required />
                      </div>

                      <div>
                        <label>Phone</label>
                        <input name="phone" type="tel" placeholder="Business contact number"
                          value={form.phone} onChange={updateField} required />
                      </div>

                      <div className="full-width">
                        <label>Company Address</label>
                        <input name="address" placeholder="Company address"
                          value={form.address} onChange={updateField} required />
                      </div>
                    </>
                  )}

                  <div className="full-width">
                    <label>Password</label>
                    <input
                      name="password"
                      type="password"
                      placeholder="Create a password (minimum 8 characters)"
                      value={form.password}
                      onChange={updateField}
                      required
                      minLength={8}
                    />
                  </div>

                </div>
              </>
            )}

            <button className="signup-submit" disabled={loading}>
              {loading ? "Submitting..." :
                role === "admin" ? "Request Admin Access" : "Create Account"}
            </button>

          </form>
        )}

        <p className="signup-login">
          Already have an account?
          <span onClick={() => onGoLogin(role)}> Login</span>
        </p>

      </div>
    </div>
  );
}

export default Signup;
