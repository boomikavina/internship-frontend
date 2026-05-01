import { useState, useEffect } from "react";
import axios from "axios";

function CompanyDashboard() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    applications: 0,
    openings: 0
  });

  useEffect(function() {
    loadInternships();
  }, []);

  const loadInternships = async function() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        window.location.href = "/";
        return;
      }

      const res = await axios.get(
        "https://internship-backend-colm.onrender.com/api/company/internships",
        { headers: { Authorization: "Bearer " + token } }
      );

      var list = res.data.internships || [];
      setInternships(list);
      setStats({
        total: list.length,
        applications: res.data.totalApplications || 0,
        openings: res.data.totalOpenings || 0
      });
      setLoading(false);

    } catch (err) {
      console.log("Error:", err.message);
      setLoading(false);
    }
  };

  const handleDelete = async function(id) {
    if (!window.confirm("Delete this internship?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        "https://internship-backend-colm.onrender.com/api/company/internship/" + id,
        { headers: { Authorization: "Bearer " + token } }
      );
      setInternships(internships.filter(function(i) {
        return i._id !== id;
      }));
    } catch (err) {
      alert("Error deleting internship");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-4xl mb-4">🏢</div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Company Dashboard
            </h2>
            <p className="text-sm text-gray-500">
              Manage your internship listings
            </p>
          </div>
          <a
            href="/post-internship"
            className="bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition"
          >
            + Post Internship
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-blue-700">{stats.total}</div>
            <div className="text-sm text-gray-500 mt-1">Total Listings</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-green-600">{stats.applications}</div>
            <div className="text-sm text-gray-500 mt-1">Applications</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-amber-500">{stats.openings}</div>
            <div className="text-sm text-gray-500 mt-1">Total Openings</div>
          </div>
        </div>

        {internships.length === 0 ? (
          <div className="text-center bg-white rounded-xl border border-gray-200 p-12">
            <div className="text-5xl mb-4">📋</div>
            <p className="text-gray-700 font-medium mb-2">
              No internships posted yet
            </p>
            <p className="text-gray-400 text-sm mb-6">
              Post your first internship to start receiving applications
            </p>
            <a
              href="/post-internship"
              className="bg-blue-700 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-800"
            >
              Post Internship
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {internships.map(function(item, i) {
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">

                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">{item.company}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
                        Active
                      </span>
                      <button
                        onClick={function() { handleDelete(item._id); }}
                        className="bg-red-50 text-red-600 text-xs px-3 py-1 rounded-full hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
                    <span>📍 {item.location}</span>
                    <span>⏱ {item.duration}</span>
                    <span>💰 {item.stipend}</span>
                    <span>🏢 {item.sector}</span>
                    <span>👥 {item.openings} openings</span>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {item.skills_required && item.skills_required.split(" ").map(function(skill, j) {
                      return (
                        <span key={j} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                          {skill}
                        </span>
                      );
                    })}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default CompanyDashboard;
