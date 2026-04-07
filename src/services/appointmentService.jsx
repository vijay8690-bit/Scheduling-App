export const addAppointment = (appointment) => {
  const existing =
    JSON.parse(localStorage.getItem("appointments")) || [];

  const updated = [...existing, appointment];

  localStorage.setItem("appointments", JSON.stringify(updated));

  console.log("Saved Data:", updated); 
};

export const getAppointments = () => {
  return JSON.parse(localStorage.getItem("appointments")) || [];
};