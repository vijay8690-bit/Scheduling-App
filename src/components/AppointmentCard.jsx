import React from "react";

const AppointmentCard = ({ appointment, onCancel }) => {
  if (!appointment) 
    return null;

  const { id, providerName, time, image, category } = appointment;

  return (
    <div className="border p-4 rounded shadow flex items-center justify-between space-x-4">
      <div className="flex items-center space-x-4 ">
        {image && (
          <img src={image} alt={providerName} className="w-16 h-16 rounded-full" />
        )}
        <div>
          <h3 className="font-bold">{providerName}</h3>
          {category && <p className="text-gray-500">{category}</p>}
          <p className="text-gray-700">Time: {time}</p>
        </div>
      </div>

      {onCancel && (
        <button
          onClick={() => onCancel(id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

export default AppointmentCard;