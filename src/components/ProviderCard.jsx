import React from "react";

const ProviderCard = ({ provider, onClick }) => (
  <div
    className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:shadow-xl cursor-pointer transition"
    onClick={onClick}
  >
    <img src={provider.image} alt={provider.name} className="w-24 h-24 rounded-full mb-2 object-cover" />
    <h2 className="text-lg font-semibold">{provider.name}</h2>
    <p className="text-gray-500">{provider.category}</p>
  </div>
);

export default ProviderCard;