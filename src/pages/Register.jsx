import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === form.email)) {
      alert("User already exists");
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <input type="text" name="name" placeholder="Name" className="w-full border p-2 mb-3" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" className="w-full border p-2 mb-3" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="w-full border p-2 mb-3" onChange={handleChange} />

        <button onClick={handleRegister} className="w-full bg-blue-500 text-white p-2 rounded">Register</button>

        <p className="text-center mt-3">
          Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;