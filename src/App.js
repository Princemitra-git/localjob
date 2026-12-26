import "./App.css";
import About from "./About";
import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Signup from "./Signup";
import ForgotPassword from "./ForgotPassword";
import Categories from "./Categories";
import FindJobs from "./FindJobs";
import JobDetails from "./JobDetails";
import Companies from "./Companies";

const jobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Meerut, UP",
    type: "Full Time",
    salary: "₹15,000 - ₹25,000",
    icon: "💻",
  },
  {
    title: "Data Entry Operator",
    company: "Digital Services",
    location: "Baghpat, UP",
    type: "Part Time",
    salary: "₹8,000 - ₹12,000",
    icon: "📊",
  },
  {
    title: "Web Development Intern",
    company: "Creative Tech",
    location: "Noida, UP",
    type: "Internship",
    salary: "₹5,000 - ₹10,000",
    icon: "🚀",
  },
];

function App() {
  const [page, setPage] = useState("home");
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [loginRole, setLoginRole] = useState("user");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [authToken, setAuthToken] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [returnToSearch, setReturnToSearch] = useState(false);

  if (page === "companies") {
    return (
      <Companies
        user={loggedInUser}
        onGoHome={() => setPage("home")}
        onGoLogin={() => setPage("login")}
      />
    );
  }

  if (page === "jobdetails") {
    return (
      <JobDetails
        job={selectedJob}
        onBack={() => setPage("home")}
        onApply={() => {
          if (!loggedInUser) {
            setPage("login");
          } else {
            alert("Job application process will be connected next.");
          }
        }}
      />
    );
  }

  if (page === "categories") {
    return (
      <Categories
        onGoHome={() => setPage("home")}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setPage("findjobs");
        }}
      />
    );
  }
  if (page === "findjobs") {
    return (
      <FindJobs
        user={loggedInUser}
        selectedCategory={selectedCategory}
        initialSearch={searchTerm}
        initialLocation={searchLocation}
        onGoHome={() => setPage("home")}
        onGoLogin={() => {
          if (loggedInUser) {
            alert("You are already logged in!");
          } else {
            setPage("login");
          }
        }}
      />
    );
  }
  if (page === "forgot") {
    return (
      <ForgotPassword
        onBackToLogin={() => setPage("login")}
      />
    );
  }
  if (page === "signup") {
    return (
      <Signup
        onGoHome={() => setPage("home")}
        onGoLogin={(role) => {
          setLoginRole(role);
          setPage("login");
        }}
      
      />
    );
  }
  if (page === "login-options") {
    return (
      <div className="login-options-page">
        <h2>Choose Login Type</h2>

        <button onClick={() => {
          setLoginRole("user");
          setPage("login");
        }}>
          User Login
        </button>

        <button onClick={() => {
          setLoginRole("employer");
          setPage("login");
        }}>
          Employer Login
        </button>

        <button onClick={() => {
          setLoginRole("admin");
          setPage("login");
        }}>
          Admin Login
        </button>

        <button onClick={() => setPage("home")}>
          Back to Home
        </button>
      </div>
    );
  }
  if (page === "login") {
    return (
      <Login
        loginRole={loginRole}
        onGoHome={() => setPage("home")}
        onGoSignUp={() => setPage("signup")}
        onForgotPassword={() => setPage("forgot")}
        onLoginSuccess={(user, token) => {
          setLoggedInUser(user);
          setAuthToken(token);

          if (returnToSearch) {
            setPage("findjobs");
            setReturnToSearch(false);
          } else {
            setPage("dashboard");
          }
        }}
      />
    );
  }

  if (page === "dashboard") {
    return (
      <Dashboard
        user={loggedInUser}
        authToken={authToken}
        onGoHome={() => setPage("home")}
        onLogout={() => {
          setLoggedInUser(null);
          setPage("home");
        }}
      />
    );
  }

  if (page === "about") {
    return <About onHome={() => setPage("home")} />;
  }
  if (page === "about") {
    return <About onHome={() => setPage("home")} />;
  }
  return (
    <div className={isDarkTheme ? "app dark-theme" : "app"}>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">L</span>
          Local<span>Jobs</span>
        </div>

        <ul className="nav-links">
          <li className="active">Home</li>
          {/* <li>Find Jobs</li> */}
          <li onClick={() => setPage("findjobs")}>
            Find Jobs
          </li>
          {/* <li>Companies</li> */}
          <li onClick={() => setPage("companies")}>
            Companies
          </li>
          <li onClick={() => setPage("about")}>About Us</li>
        </ul>
        <div className="nav-actions">

          <button
            className="theme-btn"
            onClick={() => setIsDarkTheme(!isDarkTheme)}
          >
            {isDarkTheme ? "☀️" : "🌙"}
          </button>

          {loggedInUser ? (
            <>
              <button
                className="login-btn"
                onClick={() => setPage("dashboard")}
              >
                My Profile
              </button>

              {/* <button
                className="signup-btn"
                onClick={() => {
                  setLoggedInUser(null);
                  setPage("home");
                }}
              >
                Logout
              </button> */}
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => setPage("login-options")}
              >
                Login
              </button>

              <button className="signup-btn" onClick={() => setPage("signup")}>
                Get Started ↗
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-tag">
            ✨ Your Career, Your Location
          </div>

          <h1>
            Find Your <span>Dream Job</span>
            <br />
            Around Your Area.
          </h1>

          <p>
            Discover amazing job opportunities near you.
            Connect with local companies and take the next
            step in your career.
          </p>

          <div className="search-panel">
            <div className="search-field">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Job title or keyword"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="search-divider"></div>

            <div className="search-field">
              <span>⌖</span>
              <input
                type="text"
                placeholder="City or location"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>

            <button
              className="search-btn"
              onClick={() => {
                if (!loggedInUser) {
                  alert("Please login first to search jobs.");
                  setReturnToSearch(true);
                  setPage("login");
                } else {
                  setPage("findjobs");
                }
              }}
            >
              Search Jobs →
            </button>
          </div>

          <div className="popular">
            <b>Popular:</b>
            <span>Developer</span>
            <span>Data Entry</span>
            <span>Internship</span>
          </div>
        </div>


        <div className="hero-visual">
          <div className="visual-circle">
            <div className="visual-icon">💼</div>
          </div>

          <div className="floating-card card-one">
            <span className="float-icon">🎯</span>
            <div>
              <b>Find the right job</b>
              <small>Opportunities near you</small>
            </div>
          </div>

          <div className="floating-card card-two">
            <span className="float-icon">🎉</span>
            <div>
              <b>New opportunities</b>
              <small>Your career starts here</small>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div>
          <h2>500+</h2>
          <p>Job Opportunities</p>
        </div>
        <div>
          <h2>100+</h2>
          <p>Local Companies</p>
        </div>
        <div>
          <h2>1,000+</h2>
          <p>Job Seekers</p>
        </div>
        <div>
          <h2>50+</h2>
          <p>Local Areas</p>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="section-heading">
          <div>
            <span className="small-heading">EXPLORE OPPORTUNITIES</span>
            <h2>Browse by Category</h2>
            <p>Find a job that matches your interests.</p>
          </div>
          <button className="view-btn" onClick={() => setPage("categories")}>View All →</button>

        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-icon purple">💻</div>
            <h3>Technology</h3>
            <p>Software & IT jobs</p>
          </div>

          <div className="category-card">
            <div className="category-icon orange">📊</div>
            <h3>Data Entry</h3>
            <p>Office & computer jobs</p>
          </div>

          <div className="category-card">
            <div className="category-icon green">🎓</div>
            <h3>Internship</h3>
            <p>Start your career</p>
          </div>

          <div className="category-card">
            <div className="category-icon pink">🏢</div>
            <h3>Office Work</h3>
            <p>Local office jobs</p>
          </div>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="latest-jobs">
        <div className="section-heading">
          <div>
            <span className="small-heading">RECENT OPENINGS</span>
            <h2>Latest Job Opportunities</h2>
            <p>Explore the latest jobs around your area.</p>
          </div>
          <button className="view-btn" onClick={() => setPage("findjobs")}>Explore Jobs →</button>

        </div>

        <div className="jobs-grid">
          {jobs.map((job, index) => (
            <div className="job-card" key={index}>
              <div className="job-top">
                <div className="company-icon">{job.icon}</div>
                <span className="job-type">{job.type}</span>
              </div>

              <h3>{job.title}</h3>
              <p className="company-name">{job.company}</p>

              <div className="job-info">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary}</span>
              </div>

              <button className="apply-btn" onClick={() => {
                setSelectedJob(job);
                setPage("jobdetails");
              }}>
                View Details →
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div>
          <span>YOUR NEXT OPPORTUNITY IS HERE</span>
          <h2>Ready to find your next job?</h2>
          <p>Create your profile and discover opportunities near you.</p>
        </div>
        {/* <button>Join LocalJobs ↗</button> */}
        <button onClick={() => {
          if (loggedInUser) {
            alert("You are already logged in!");
          } else {
            setPage("signup");
          }
        }}>
          Join LocalJob
        </button>
      </section>

      {/* Footer */}
      <footer>
        <div className="logo">
          <span className="logo-icon">L</span>
          Local<span>Jobs</span>
        </div>
        <p>Connecting local talent with local opportunities.</p>
        <small>© 2026 LocalJobs. All rights reserved.</small>
      </footer>

    </div>
  );
}

export default App;
