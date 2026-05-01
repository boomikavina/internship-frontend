import { useState, useEffect } from "react";
import axios from "axios";

function CompanyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(function() {
    loadApplications();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadApplications = async function() {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "https://internship-backend-colm.onrender.com/api/applications/company-applications",
        { headers: { Authorization: "Bearer " + token } }
      );
      setApplications(res.data.applications || []);
      setLoading(false);
    } catch (err) {
      console.log("Error:", err.message);
      setLoading(false);
    }
  };

  const handleStatus = async function(id, status) {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "https://internship-backend-colm.onrender.com/api/applications/status/" + id,
        { status: status },
        { headers: { Authorization: "Bearer " + token } }
      );
      setApplications(applications.map(function(app) {
        if (app._id === id) {
          return Object.assign({}, app, { status: status });
        }
        return app;
      }));
    } catch (err) {
      alert("Error updating status");
    }
  };

  const getStatusColor = function(status) {
    if (status === "accepted") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-gray-600 font-medium">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-1">
              📋 Student Applications
            </h2>
            <p className="text-sm text-gray-500">
              Review and respond to student applications
            </p>
          </div>
          <a
            href="/company-dashboard"
            className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-50"
          >
            ← Back to Dashboard
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-blue-700">
              {applications.length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Total Applications</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-yellow-500">
              {applications.filter(function(a) { return a.status === "pending"; }).length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Pending Review</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {applications.filter(function(a) { return a.status === "accepted"; }).length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Accepted</div>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="text-center bg-white rounded-xl border border-gray-200 p-12">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-gray-700 font-medium mb-2">No applications yet</p>
            <p className="text-gray-400 text-sm">
              Students will appear here when they apply to your internships
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {applications.map(function(app, i) {
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">

                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {app.studentName}
                      </h3>
                      <p className="text-sm text-gray-500">{app.studentEmail}</p>
                    </div>
                    <span className={
                      "text-xs font-medium px-3 py-1 rounded-full " +
                      getStatusColor(app.status)
                    }>
                      {app.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="text-gray-400 text-xs">College</span>
                      <p className="font-medium">{app.college || "Not provided"}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-xs">Degree</span>
                      <p className="font-medium">{app.degree || "Not provided"}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-gray-400 text-xs block mb-2">Skills</span>
                    <div className="flex flex-wrap gap-2">
                      {app.skills && app.skills.map(function(skill, j) {
                        return (
                          <span key={j} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {app.resume && (
                    <div className="mb-4">
                      <a
                        href={app.resume}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 text-sm hover:underline"
                      >
                        📄 View Resume
                      </a>
                    </div>
                  )}

                  <div className="text-xs text-gray-400 mb-4">
                    Applied on {new Date(app.appliedAt).toLocaleDateString("en-IN", {
                      day: "numeric", month: "short", year: "numeric"
                    })}
                  </div>

                  {app.status === "pending" && (
                    <div className="flex gap-3">
                      <button
                        onClick={function() { handleStatus(app._id, "accepted"); }}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition"
                      >
                        ✅ Accept
                      </button>
                      <button
                        onClick={function() { handleStatus(app._id, "rejected"); }}
                        className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition border border-red-200"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  )}

                  {app.status === "accepted" && (
                    <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg text-center">
                      🎉 You accepted this student!
                    </div>
                  )}

                  {app.status === "rejected" && (
                    <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg text-center">
                      Application rejected
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default CompanyApplications;
