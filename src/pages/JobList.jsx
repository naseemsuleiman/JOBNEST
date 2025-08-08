// src/pages/JobsList.jsx
import React, { useEffect, useState } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import JobCard from "../components/JobCard";

export default function JobsList(){
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "jobs_snippets"), orderBy("createdAt", "desc"));
    getDocs(q).then(snap => {
      setJobs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
  }, []);
  return (
    <div>
      <h1>Open jobs</h1>
      {jobs.map(job => <JobCard key={job.id} job={job} />)}
    </div>
  );
}
