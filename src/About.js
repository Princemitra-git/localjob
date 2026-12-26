
import "./About.css";

function About({ onHome }) {
  return (
    <div className="about-page">

      {/* Header */}
      <nav className="about-navbar">
        <h2>Local<span>Jobs</span></h2>

        <button onClick={onHome} className="home-btn">
          ← Back to Home
        </button>
      </nav>

      {/* Hero */}
      <section className="about-hero">
        <span className="about-tag">ABOUT OUR PLATFORM</span>

        <h1>
          Connecting Local Talent
          <br />
          With <span>Local Opportunities</span>
        </h1>

        <p>
          We help job seekers discover nearby opportunities
          and connect local companies with the right talent.
        </p>
      </section>

      {/* About Content */}
      <section className="about-content">

        <div className="about-card">
          <div className="about-icon">🎯</div>
          <h2>Who We Are</h2>
          <p>
            LocalJobs is a local area job portal designed to
            connect companies and job seekers on one platform.
            Our goal is to make local job searching easier,
            faster and more convenient.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">🚀</div>
          <h2>Our Mission</h2>
          <p>
            Our mission is to help people find suitable jobs
            near their location and help employers find
            talented candidates for their businesses.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">🤝</div>
          <h2>What We Offer</h2>
          <p>
            Search jobs by location, explore full-time,
            part-time and internship opportunities, and
            connect with local companies.
          </p>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose LocalJobs?</h2>

        <div className="why-grid">
          <div>📍 Area-wise Job Search</div>
          <div>💼 Multiple Job Categories</div>
          <div>🏢 Local Company Connections</div>
          <div>📱 Easy to Use Platform</div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section">
        <h2>Have Any Questions?</h2>

        <p>
          We would love to hear from you.
          Contact us through WhatsApp for any queries or support.
        </p>

        <a
          href="https://wa.me/91YOURNUMBER?text=Hello%20LocalJobs,%20I%20want%20to%20know%20more."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          <span>☏</span> Message Us on WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <h2>Local<span>Jobs</span></h2>
        <p>Connecting local talent with local opportunities.</p>
        <small>© 2026 LocalJobs. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default About;
