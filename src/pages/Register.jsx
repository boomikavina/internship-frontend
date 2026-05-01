import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "student"
  });
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // One handler updates any field by name
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");

    try {
      await axios.post("https://internship-backend-colm.onrender.com/api/auth/register", form);
      setSuccess("Account created! Redirecting to login...");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md">

        <h2 className="text-2xl font-semibold text-gray-800 mb-1">Create account</h2>
        <p className="text-sm text-gray-500 mb-6">Join the PM Internship Scheme</p>

        {error   && <div className="bg-red-50  text-red-600   text-sm px-4 py-2 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-50 text-green-600 text-sm px-4 py-2 rounded mb-4">{success}</div>}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">

          <div>
            <label className="text-sm text-gray-600 block mb-1">Full name</label>
            <input name="name" required value={form.name} onChange={handleChange}
              placeholder="Rahul Sharma"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Email</label>
            <input name="email" type="email" required value={form.email} onChange={handleChange}
              placeholder="you@email.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Password</label>
            <input name="password" type="password" required value={form.password} onChange={handleChange}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">I am a</label>
            <select name="role" value={form.role} onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="student">Student</option>
              <option value="company">Company</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit"
            className="bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition">
            Create account
          </button>

        </form>
      </div>
    </div>
  );
}

export default Register;