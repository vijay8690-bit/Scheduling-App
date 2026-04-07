import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { providers } from "../services/providerData";

const timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM"];

const ProviderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const provider = providers.find(p => p.id === parseInt(id));

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <img src={provider.image} alt={provider.name} className="w-32 h-32 rounded-full mb-4" />
      <h2 className="text-2xl font-bold mb-2">{provider.name}</h2>
      <p className="text-gray-500 mb-4">{provider.category}</p>

      <h3 className="text-xl font-semibold mb-2">Select Time Slot</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
        {timeSlots.map((time) => (
          <button
            key={time}
            onClick={() => navigate(`/booking/${provider.id}?time=${time}`)}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProviderDetail;