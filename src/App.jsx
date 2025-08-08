import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JobsList from "./pages/JobsList";
import JobDetails from "./pages/JobDetails";
import Login from "./pages/Login";
import Signup from "../pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<JobsList />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
