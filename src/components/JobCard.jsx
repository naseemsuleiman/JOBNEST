// src/components/JobCard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title} — {job.company}</h3>
      <p>{job.shortDescription}</p>
      <Link to={`/jobs/${job.id}`}>View details</Link>
    </div>
  );
}
