// src/pages/JobDetails.jsx
import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";
import { useParams, Navigate, useLocation } from "react-router-dom";

export default function JobDetails() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const location = useLocation();
  const [full, setFull] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const d = await getDoc(doc(db, "jobs_full", id));
        if (!d.exists()) {
          setErr("Details not found.");
        } else {
          setFull(d.data());
        }
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [currentUser, id]);

  if (!currentUser) {
    // redirect to login but preserve where user wanted to go
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (loading) return <div>Loading...</div>;
  if (err) return <div>{err}</div>;

  return (
    <div>
      <h1>Job details</h1>
      <div>{full?.fullDescription}</div>
      <div><strong>Responsibilities</strong><div>{full?.responsibilities}</div></div>
      <div><strong>Qualifications</strong><div>{full?.qualifications}</div></div>
    </div>
  );
}
