// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import ExploreCrops from "./Pages/ExploreCrops";
import FarmerDashboard from './Pages/FarmerDashboard';
// import Auth from "./Pages/Login";
import AdminPanel from "../src/Components/AdminPanel";
import LoginRegister from '../src/Components/LoginRegister';
import ServicesPage from './Pages/ServicesPage';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/explore" element={<ExploreCrops />} />
        <Route path="/farmer/:id" element={<FarmerDashboard />} />
        {/* <Route path="/auth" element={<Auth />} /> */}
        <Route path="/login" element={<LoginRegister />} />
        {/* The new admin route with nested routes */}
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="/services" element={<ServicesPage />} />
      </Routes>
    </Router>
  );
}

export default App;