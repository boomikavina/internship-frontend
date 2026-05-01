import { useState, useEffect } from "react";
import axios from "axios";

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading,         setLoading]         = useState(true);
  const [error,           setError]           = useState("");
  const [profile,         setProfile]         = useState(null);
  const [myApplications,  setMyApplications]  = useState([]);

  useEffect(function() {
    loadAll();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadAll = async function() {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login first!");
        setLoading(false);
        return;
      }

      // Load profile, recommendations and applications together
      const [profileRes, aiRes, appsRes] = await Promise.all([
        axios.get("https://internship-backend-colm.onrender.com/api/student/profile", {
          headers: { Authorization: "Bearer " + token }
        }),
        axios.post("https://ai-engine-mpus.onrender.com/recommend", {
          student_id: "load_after_profile"
        }).catch(function() { return { data: { recommendations: [] } }; }),
        axios.get("https://internship-backend-colm.onrender.com/api/applications/my-applications", {
          headers: { Authorization: "Bearer " + token }
        }).catch(function() { return { data: { applications: [] } }; })
      ]);

      const profileData = profileRes.data;
      setProfile(profileData);
      setMyApplications(appsRes.data.applications || []);

      // Now get recommendations with real student ID
      const userId = profileData.userId || profileData._id;
      const realAiRes = await axios.post(
        "https://ai-engine-mpus.onrender.com/recommend",
        { student_id: userId.toString() }
      );

      setRecommendations(realAiRes.data.recommendations || []);
      setLoading(false);

    } catch (err) {
      console.log("Error:", err.message);
      setError(err.response?.data?.error || err.message || "Something went wrong!");
      setLoading(false);
    }
  };

  // Check application status for an internship
  const getApplicationStatus = function(internshipId) {
    if (!internshipId) return null;
    var app = myApplications.find(function(a) {
      if (!a.internshipId) return false;
      var appIntId = typeof a.internshipId === "object"
        ? a.internshipId._id
        : a.internshipId;
      return appIntId && appIntId.toString() === internshipId.toString();
    });
    return app ? app.status : null;
  };

  const handleApply = async function(item) {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://internship-backend-colm.onrender.com/api/applications/apply",
        { internshipId: item._id },
        { headers: { Authorization: "Bearer " + token } }
      );
      // Reload applications
      const appsRes = await axios.get(
        "https://internship-backend-colm.onrender.com/api/applications/my-applications",
        { headers: { Authorization: "Bearer " + token } }
      );
      setMyApplications(appsRes.data.applications || []);
      alert("Successfully applied to " + item.title + "!");
    } catch (err) {
      if (err.response?.data?.message === "Already applied for this internship!") {
        alert("You already applied for this internship!");
      } else {
        alert("Error applying. Please try again.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">🤖</div>
          <p className="text-lg font-medium text-gray-700">
            AI is matching internships for you...
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Reading your profile and finding best matches
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-xl shadow max-w-md">
          <div className="text-5xl mb-4">❌</div>
          <p className="text-red-500 font-medium mb-2">Error</p>
          <p className="text-gray-500 text-sm mb-6">{error}</p>
          <button
            onClick={loadAll}
            className="bg-blue-700 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-800"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-xl shadow max-w-md">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-gray-700 font-medium mb-2">No recommendations found</p>
          <p className="text-gray-400 text-sm mb-6">
            Update your profile with more skills
          </p>
          <a
            href="/profile"
            className="bg-blue-700 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-800"
          >
            Update Profile
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          🤖 AI Recommendations
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          {recommendations.length} internships matched — ranked by best fit
        </p>

        {profile && (
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Your skills used for matching
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.skills && profile.skills.map(function(s, i) {
                return (
                  <span key={i} className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                    {s}
                  </span>
                );
              })}
              {profile.interests && profile.interests.map(function(s, i) {
                return (
                  <span key={i} className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    {s}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {recommendations.map(function(item, i) {
            var status = getApplicationStatus(item._id);

            return (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition">

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {i === 0 && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">
                          ⭐ Best Match
                        </span>
                      )}
                      {i === 1 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                          2nd Best
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.company}</p>
                  </div>
                  <span className={
                    "text-white text-sm font-bold px-4 py-2 rounded-full " +
                    (item.match_score >= 70 ? "bg-green-500" :
                    item.match_score >= 40 ? "bg-amber-500" : "bg-gray-400")
                  }>
                    {item.match_score}%
                  </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                  <div
                    className={
                      "h-2 rounded-full transition-all " +
                      (item.match_score >= 70 ? "bg-green-500" :
                      item.match_score >= 40 ? "bg-amber-500" : "bg-gray-400")
                    }
                    style={{ width: item.match_score + "%" }}
                  />
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
                  <span>📍 {item.location}</span>
                  <span>⏱ {item.duration}</span>
                  <span>💰 {item.stipend}</span>
                  <span>🏢 {item.sector}</span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{item.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {item.skills_required && item.skills_required.split(" ").map(function(skill, j) {
                    return (
                      <span key={j} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                        {skill}
                      </span>
                    );
                  })}
                </div>

                {/* Show application status or apply button */}
                {status === "accepted" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-center">
                    <p className="text-green-700 font-medium text-sm">
                      ✅ ACCEPTED
                    </p>
                    <p className="text-green-600 text-xs mt-1">
                      🎉 Congratulations! You got selected for this internship!
                    </p>
                  </div>
                )}

                {status === "rejected" && (
                  <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-center">
                    <p className="text-red-600 font-medium text-sm">
                      ❌ REJECTED
                    </p>
                    <p className="text-red-400 text-xs mt-1">
                      Better luck next time! Try other internships.
                    </p>
                  </div>
                )}

                {status === "pending" && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-center">
                    <p className="text-yellow-700 font-medium text-sm">
                      ⏳ PENDING
                    </p>
                    <p className="text-yellow-600 text-xs mt-1">
                      Application submitted! Waiting for company response...
                    </p>
                  </div>
                )}

                {!status && (
                  <button
                    onClick={function() { handleApply(item); }}
                    className="w-full bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800 transition"
                  >
                    Apply Now
                  </button>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Recommendations;
