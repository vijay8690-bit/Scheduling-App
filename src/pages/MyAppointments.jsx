import { useEffect, useState } from "react";
import AppointmentCard from "../components/AppointmentCard";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  }, []);

  const handleCancel = (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;

    const updated = appointments.filter((a) => a.id !== id);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
    alert("Appointment cancelled!");
  };

  return (
    <div className="p-4 min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4 text-center">My Appointments</h1>

      {appointments.length === 0 ? (
        <p className="text-center text-gray-500">No appointments found</p>
      ) : (
        <div className="space-y-3">
          {appointments.map((a) => (
            <AppointmentCard key={a.id} appointment={a} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments; // ✅ only once