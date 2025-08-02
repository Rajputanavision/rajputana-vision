// App.jsx - Final Routing Setup
import React from "react"; 
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home"; 
import SmartInterface from "./pages/LiveTracker/SmartInterface"; 
import Guidance from "./pages/Guidance"; 
import Community from "./pages/Community"; 
import Features from "./pages/Features"; 
import Login from "./pages/Login"; 
import Signup from "./pages/Signup"; 
import Navbar from "./components/Navbar";
import LiveDashboard from "./pages/LiveDashboard";

const App = () => { 
  return ( 
    <> 
      <Navbar /> 
      <Routes> 
        <Route path="/" element={<Home />} /> 
        <Route path="/tracker" element={<SmartInterface />} /> 
        <Route path="/guidance" element={<Guidance />} /> 
        <Route path="/community" element={<Community />} /> 
        <Route path="/features" element={<Features />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/livedashboard" element={<LiveDashboard />} />
      </Routes> 
    </> 
  ); 
};

export default App;