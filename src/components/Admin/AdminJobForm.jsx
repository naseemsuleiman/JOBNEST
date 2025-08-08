// src/components/Admin/AddJobForm.jsx
import React, { useState } from "react";
import { collection, addDoc, setDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../contexts/AuthContext";

export default function AddJobForm() {
  const { currentUser } = useAuth();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // create snippet
      const snippetRef = await addDoc(collection(db, "jobs_snippets"), {
        title,
        company,
        location,
        shortDescription,
        salary: "",
        createdAt: serverTimestamp(),
        postedBy: currentUser.uid
      });
      // create full doc with same id
      await setDoc(doc(db, "jobs_full", snippetRef.id), {
        fullDescription,
        responsibilities: "",
        qualifications: "",
        howToApply: ""
      });
      // reset
      setTitle(""); setCompany(""); setLocation(""); setShortDescription(""); setFullDescription("");
      alert("Job posted!");
    } catch (err) {
      console.error(err);
      alert("Error posting job: " + err.message);
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" required/>
      <input value={company} onChange={(e)=>setCompany(e.target.value)} placeholder="Company" required/>
      <input value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="Location" />
      <textarea value={shortDescription} onChange={(e)=>setShortDescription(e.target.value)} placeholder="Snippet" />
      <textarea value={fullDescription} onChange={(e)=>setFullDescription(e.target.value)} placeholder="Full description" />
      <button type="submit" disabled={submitting}>Post Job</button>
    </form>
  );
}
