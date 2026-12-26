
import React from "react";
import "./JobDetails.css";

function JobDetails({ job, onBack, onApply }) {
  if (!job) {
    return <p>Job details not found.</p>;
  }

  return (
    <div className="job-details-page">
      <div className="job-details-header">
        <button onClick={onBack}>← Back to Jobs</button>
        <h2>LocalJobs</h2>
      </div>

      <div className="job-details-card">
        <h1>{job.title}</h1>
        <h3>{job.company}</h3>

        <div className="job-info">
          <span>📍 {job.location}</span>
          <span>💼 {job.type}</span>
          <span>💰 {job.salary || "Not specified"}</span>
          <span>📂 {job.category}</span>
        </div>

        <hr />

        <h3>About the Job</h3>
        <p>{job.description || "Job description will be updated by the employer."}</p>

        <h3>Required Qualification</h3>
        <p>{job.qualification || "As per company requirements."}</p>

        <h3>Required Skills</h3>
        <p>{job.skills || "As per job requirements."}</p>

        <h3>Job Responsibilities</h3>
        <p>{job.responsibilities || "Details will be provided by the employer."}</p>

        <button className="details-apply-btn" onClick={onApply}>
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobDetails;
