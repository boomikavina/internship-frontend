import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const navigate = useNavigate();

  const handleLogin = async function(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("https://internship-backend-colm.onrender.com/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role",  res.data.role);
      localStorage.setItem("name",  res.data.name);

      setLoading(false);

      if (res.data.role === "company") {
        navigate("/company-dashboard");
      } else if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/profile");
      }

    } catch (err) {
      setLoading(false);
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md">

        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🎓</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-500">Login to your PM Internship account</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <div>
            <label className="text-sm text-gray-600 block mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={function(e) { setEmail(e.target.value); }}
              placeholder="you@email.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={function(e) { setPassword(e.target.value); }}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={
              "py-2 rounded-lg text-sm font-medium transition " +
              (loading
                ? "bg-blue-400 text-white cursor-not-allowed"
                : "bg-blue-700 text-white hover:bg-blue-800")
            }
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 font-medium mb-2">Login as:</p>
          <div className="flex flex-col gap-1 text-xs text-gray-400">
            <span>👤 Student → goes to Profile page</span>
            <span>🏢 Company → goes to Company Dashboard</span>
            <span>⚙️ Admin → goes to Admin Panel</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          No account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register here
          </a>
        </p>

      </div>
    </div>
  );
}

export default Login;
