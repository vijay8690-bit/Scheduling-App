import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { providers } from "../services/providerData";
import { addAppointment } from "../services/appointmentService";

const Booking = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const provider = providers.find(p => p.id === parseInt(id));

  const query = new URLSearchParams(location.search);
  const time = query.get("time");

  const handleConfirm = () => {
    console.log("Before Save:", localStorage.getItem("appointments"));
    addAppointment({ id: Date.now(), providerId: provider.id, providerName: provider.name, time });
    console.log("Before Save:", localStorage.getItem("appointments"));
    alert(`Appointment booked with ${provider.name} at ${time}`);
    console.log("Saving appointment:", {
    providerId: provider.id,
    providerName: provider.name,
    time
    });
    navigate("/appointments");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-2">{provider.name}</h2>
      <p className="text-gray-500 mb-4">{provider.category}</p>
      <p className="mb-4">Time Slot: <strong>{time}</strong></p>
      <button onClick={handleConfirm} className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
        Confirm Booking
      </button>
    </div>
  );

  
};

export default Booking;