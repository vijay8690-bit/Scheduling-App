import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProviderDetail from "./pages/ProviderDetail.jsx";
import Booking from "./pages/Booking.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/provider/:id" element={<ProviderDetail />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/appointments" element={<MyAppointments />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;