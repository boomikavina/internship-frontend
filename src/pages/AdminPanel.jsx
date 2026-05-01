import { useState, useEffect } from "react";
import axios from "axios";

function AdminPanel() {
  const [stats,        setStats]        = useState({
    totalStudents:    0,
    totalCompanies:   0,
    totalInternships: 0,
    totalApplications: 0
  });
  const [students,     setStudents]     = useState([]);
  const [internships,  setInternships]  = useState([]);
  const [companies,    setCompanies]    = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [activeTab,    setActiveTab]    = useState("overview");

  useEffect(function() {
    loadAdminData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadAdminData = async function() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        window.location.href = "/";
        return;
      }

      const res = await axios.get(
        "https://internship-backend-colm.onrender.com/api/admin/stats",
        { headers: { Authorization: "Bearer " + token } }
      );

      setStats(res.data.stats || {});
      setStudents(res.data.students || []);
      setInternships(res.data.internships || []);
      setCompanies(res.data.companies || []);
      setLoading(false);

    } catch (err) {
      console.log("Error:", err.message);
      setLoading(false);
    }
  };

  const handleDeleteInternship = async function(id) {
    if (!window.confirm("Delete this internship?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        "https://internship-backend-colm.onrender.com/api/admin/internship/" + id,
        { headers: { Authorization: "Bearer " + token } }
      );
      setInternships(internships.filter(function(i) {
        return i._id !== id;
      }));
    } catch (err) {
      alert("Error deleting internship");
    }
  };

  const handleDeleteUser = async function(id) {
    if (!window.confirm("Delete this user?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        "https://internship-backend-colm.onrender.com/api/admin/user/" + id,
        { headers: { Authorization: "Bearer " + token } }
      );
      setStudents(students.filter(function(s) {
        return s._id !== id;
      }));
    } catch (err) {
      alert("Error deleting user");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">⚙️</div>
          <p className="text-gray-600 text-lg font-medium">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-1">
            ⚙️ Admin Panel
          </h2>
          <p className="text-sm text-gray-500">
            PM Internship Scheme — Government Dashboard
          </p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-blue-700">
              {stats.totalStudents || 0}
            </div>
            <div className="text-sm text-gray-500 mt-1">Total Students</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-green-600">
              {stats.totalCompanies || 0}
            </div>
            <div className="text-sm text-gray-500 mt-1">Companies</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-amber-500">
              {stats.totalInternships || 0}
            </div>
            <div className="text-sm text-gray-500 mt-1">Internships</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
            <div className="text-3xl font-bold text-purple-600">
              {stats.totalApplications || 0}
            </div>
            <div className="text-sm text-gray-500 mt-1">Applications</div>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={function() { setActiveTab("overview"); }}
            className={
              "px-4 py-2 rounded-lg text-sm font-medium transition " +
              (activeTab === "overview"
                ? "bg-blue-700 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50")
            }
          >
            📊 Overview
          </button>
          <button
            onClick={function() { setActiveTab("students"); }}
            className={
              "px-4 py-2 rounded-lg text-sm font-medium transition " +
              (activeTab === "students"
                ? "bg-blue-700 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50")
            }
          >
            👤 Students ({students.length})
          </button>
          <button
            onClick={function() { setActiveTab("internships"); }}
            className={
              "px-4 py-2 rounded-lg text-sm font-medium transition " +
              (activeTab === "internships"
                ? "bg-blue-700 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50")
            }
          >
            💼 Internships ({internships.length})
          </button>
          <button
            onClick={function() { setActiveTab("companies"); }}
            className={
              "px-4 py-2 rounded-lg text-sm font-medium transition " +
              (activeTab === "companies"
                ? "bg-blue-700 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50")
            }
          >
            🏢 Companies ({companies.length})
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">
                📈 Platform Summary
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Students Registered</span>
                  <span className="font-medium text-gray-800">
                    {stats.totalStudents || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Companies Registered</span>
                  <span className="font-medium text-gray-800">
                    {stats.totalCompanies || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Active Internships</span>
                  <span className="font-medium text-gray-800">
                    {stats.totalInternships || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Total Applications</span>
                  <span className="font-medium text-gray-800">
                    {stats.totalApplications || 0}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-800 mb-4">
                🇮🇳 PM Scheme Impact
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Students Placed</span>
                  <span className="font-medium text-green-600">
                    {stats.totalApplications || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Sectors Covered</span>
                  <span className="font-medium text-gray-800">8</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Cities Covered</span>
                  <span className="font-medium text-gray-800">5+</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">AI Match Accuracy</span>
                  <span className="font-medium text-blue-600">85%+</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "students" && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Name</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Email</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">College</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Degree</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-gray-400">
                      No students registered yet
                    </td>
                  </tr>
                ) : (
                  students.map(function(student, i) {
                    return (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {student.name}
                        </td>
                        <td className="px-4 py-3 text-gray-500">{student.email}</td>
                        <td className="px-4 py-3 text-gray-500">
                          {student.college || "Not filled"}
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {student.degree || "Not filled"}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={function() { handleDeleteUser(student._id); }}
                            className="text-red-500 hover:text-red-700 text-xs"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "internships" && (
          <div className="flex flex-col gap-4">
            {internships.length === 0 ? (
              <div className="text-center bg-white rounded-xl border border-gray-200 p-12">
                <div className="text-5xl mb-4">💼</div>
                <p className="text-gray-500">No internships posted yet</p>
              </div>
            ) : (
              internships.map(function(item, i) {
                return (
                  <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{item.title}</h3>
                        <p className="text-sm text-gray-500">{item.company}</p>
                        <div className="flex gap-3 text-xs text-gray-400 mt-2">
                          <span>📍 {item.location}</span>
                          <span>⏱ {item.duration}</span>
                          <span>💰 {item.stipend}</span>
                          <span>🏢 {item.sector}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 items-center">
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                          Active
                        </span>
                        <button
                          onClick={function() { handleDeleteInternship(item._id); }}
                          className="bg-red-50 text-red-600 text-xs px-3 py-1 rounded-full hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === "companies" && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Company</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Email</th>
                  <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {companies.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center py-8 text-gray-400">
                      No companies registered yet
                    </td>
                  </tr>
                ) : (
                  companies.map(function(company, i) {
                    return (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {company.name}
                        </td>
                        <td className="px-4 py-3 text-gray-500">{company.email}</td>
                        <td className="px-4 py-3">
                          <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                            Active
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminPanel;
