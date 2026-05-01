import { useState, useEffect } from "react";
import axios from "axios";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading,      setLoading]      = useState(true);

  useEffect(function() {
    loadApplications();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadApplications = async function() {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "https://internship-backend-colm.onrender.com/api/applications/my-applications",
        { headers: { Authorization: "Bearer " + token } }
      );
      setApplications(res.data.applications || []);
      setLoading(false);
    } catch (err) {
      console.log("Error:", err.message);
      setLoading(false);
    }
  };

  const getStatusColor = function(status) {
    if (status === "accepted") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-700";
  };

  const getStatusIcon = function(status) {
    if (status === "accepted") return "✅";
    if (status === "rejected") return "❌";
    return "⏳";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">📋</div>
          <p className="text-gray-600 font-medium">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-1">
            📋 My Applications
          </h2>
          <p className="text-sm text-gray-500">
            Track status of all your internship applications
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-blue-700">
              {applications.length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Total Applied</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {applications.filter(function(a) { return a.status === "accepted"; }).length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Accepted</div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-yellow-500">
              {applications.filter(function(a) { return a.status === "pending"; }).length}
            </div>
            <div className="text-xs text-gray-500 mt-1">Pending</div>
          </div>
        </div>

        {applications.length === 0 ? (
          <div className="text-center bg-white rounded-xl border border-gray-200 p-12">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-gray-700 font-medium mb-2">No applications yet</p>
            <p className="text-gray-400 text-sm mb-6">
              Browse internships and apply to suitable ones
            </p>
            <a
              href="/internships"
              className="bg-blue-700 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-800"
            >
              Browse Internships
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {applications.map(function(app, i) {
              var internship = app.internshipId;
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">

                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {internship ? internship.title : "Internship"}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {internship ? internship.company : ""}
                      </p>
                    </div>
                    <span className={
                      "text-xs font-medium px-3 py-1 rounded-full " +
                      getStatusColor(app.status)
                    }>
                      {getStatusIcon(app.status)} {app.status.toUpperCase()}
                    </span>
                  </div>

                  {internship && (
                    <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
                      <span>📍 {internship.location}</span>
                      <span>⏱ {internship.duration}</span>
                      <span>💰 {internship.stipend}</span>
                      <span>🏢 {internship.sector}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
                    <span>
                      Applied on {new Date(app.appliedAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </span>
                    {app.status === "accepted" && (
                      <span className="text-green-600 font-medium">
                        🎉 Congratulations! You got selected!
                      </span>
                    )}
                    {app.status === "rejected" && (
                      <span className="text-red-500">
                        Better luck next time!
                      </span>
                    )}
                    {app.status === "pending" && (
                      <span className="text-yellow-600">
                        Waiting for company response...
                      </span>
                    )}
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

export default MyApplications;
