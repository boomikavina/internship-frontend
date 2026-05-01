import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const handleLogout = function() {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center">

      <h1 className="text-lg font-semibold">PM Internship Scheme</h1>

      <div className="flex gap-4 text-sm items-center">

        {!role && (
          <Link to="/" className="hover:underline">Login</Link>
        )}
        {!role && (
          <Link to="/register" className="hover:underline">Register</Link>
        )}

        {role === "student" && (
          <Link to="/profile" className="hover:underline">My Profile</Link>
        )}
        {role === "student" && (
          <Link to="/internships" className="hover:underline">💼 Internships</Link>
        )}
        {role === "student" && (
          <Link to="/recommendations" className="hover:underline">🤖 AI Matches</Link>
        )}
        {role === "student" && (
          <Link to="/my-applications" className="hover:underline">📋 My Applications</Link>
        )}

        {role === "company" && (
          <Link to="/company-dashboard" className="hover:underline">🏢 Dashboard</Link>
        )}
        {role === "company" && (
          <Link to="/post-internship" className="hover:underline">+ Post Internship</Link>
        )}
        {role === "company" && (
          <Link to="/company-applications" className="hover:underline">📋 Applications</Link>
        )}

        {role === "admin" && (
          <Link to="/admin" className="hover:underline">⚙️ Admin Panel</Link>
        )}

        {role && (
          <span className="text-blue-200 text-xs">
            {role === "student" ? "👤" : role === "company" ? "🏢" : "⚙️"} {name || role}
          </span>
        )}
        {role && (
          <button
            onClick={handleLogout}
            className="bg-blue-800 text-white text-xs px-3 py-1 rounded-lg hover:bg-blue-900"
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
