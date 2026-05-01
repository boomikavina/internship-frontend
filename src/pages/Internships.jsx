import { useState, useEffect } from "react";
import axios from "axios";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [filtered,    setFiltered]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [search,      setSearch]      = useState("");
  const [sector,      setSector]      = useState("All");
  const [location,    setLocation]    = useState("All");
  const [applied,     setApplied]     = useState({});
  const [profile,     setProfile]     = useState(null);

  useEffect(function() {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(function() {
    var result = internships;

    if (search) {
      result = result.filter(function(item) {
        return (
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.company.toLowerCase().includes(search.toLowerCase()) ||
          (item.skills_required && item.skills_required.toLowerCase().includes(search.toLowerCase()))
        );
      });
    }

    if (sector !== "All") {
      result = result.filter(function(item) {
        return item.sector === sector;
      });
    }

    if (location !== "All") {
      result = result.filter(function(item) {
        return item.location && item.location.toLowerCase().includes(location.toLowerCase());
      });
    }

    setFiltered(result);
  }, [search, sector, location, internships]);

  const loadData = async function() {
    try {
      const token = localStorage.getItem("token");

      // Load profile and internships together
      const [profileRes, internshipsRes] = await Promise.all([
        axios.get("https://internship-backend-colm.onrender.com/api/student/profile", {
          headers: { Authorization: "Bearer " + token }
        }).catch(function() { return { data: null }; }),
        axios.get("https://internship-backend-colm.onrender.com/api/student/internships", {
          headers: { Authorization: "Bearer " + token }
        })
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      setInternships(internshipsRes.data.internships || []);
      setFiltered(internshipsRes.data.internships || []);
      setLoading(false);

    } catch (err) {
      console.log("Error:", err.message);
      setLoading(false);
    }
  };

  // Real apply function — saves to MongoDB
  const handleApply = async function(item) {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://internship-backend-colm.onrender.com/api/applications/apply",
        { internshipId: item._id },
        { headers: { Authorization: "Bearer " + token } }
      );
      setApplied(function(prev) {
        var next = Object.assign({}, prev);
        next[item._id] = true;
        return next;
      });
      alert("Successfully applied to " + item.title + " at " + item.company + "! Check My Applications to track status.");
    } catch (err) {
      if (err.response?.data?.message === "Already applied for this internship!") {
        alert("You already applied for this internship!");
      } else {
        alert("Error applying. Please try again.");
      }
    }
  };

  // Check if student skill matches internship skill
  const isSkillMatch = function(skill) {
    if (!profile || !profile.skills) return false;
    return profile.skills.some(function(s) {
      return s.toLowerCase().includes(skill.toLowerCase()) ||
             skill.toLowerCase().includes(s.toLowerCase());
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">💼</div>
          <p className="text-gray-600 text-lg font-medium">Loading internships...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-1">
            💼 All Internships
          </h2>
          <p className="text-sm text-gray-500">
            Browse all available internships posted by companies
          </p>
        </div>

        {profile && profile.skills && profile.skills.length > 0 && (
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <p className="text-xs font-medium text-blue-700 mb-2">
              Your skills — green skills mean good match!
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map(function(s, i) {
                return (
                  <span key={i} className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                    {s}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex flex-wrap gap-3">
          <input
            type="text"
            value={search}
            onChange={function(e) { setSearch(e.target.value); }}
            placeholder="Search by title, company or skill..."
            className="flex-1 min-w-48 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={sector}
            onChange={function(e) { setSector(e.target.value); }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="All">All Sectors</option>
            <option value="IT">IT</option>
            <option value="Data Science">Data Science</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile Development">Mobile Development</option>
            <option value="Finance">Finance</option>
            <option value="Research">Research</option>
            <option value="Security">Security</option>
            <option value="Marketing">Marketing</option>
          </select>

          <select
            value={location}
            onChange={function(e) { setLocation(e.target.value); }}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="All">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Remote">Remote</option>
          </select>

          <button
            onClick={function() { setSearch(""); setSector("All"); setLocation("All"); }}
            className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-200"
          >
            Clear
          </button>
        </div>

        <p className="text-sm text-gray-500 mb-4">
          Showing {filtered.length} of {internships.length} internships
        </p>

        {filtered.length === 0 ? (
          <div className="text-center bg-white rounded-xl border border-gray-200 p-12">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-700 font-medium mb-2">No internships found</p>
            <p className="text-gray-400 text-sm">Try changing your search or filters</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map(function(item, i) {
              return (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition">

                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium">
                        {item.company}
                      </p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">
                      {item.openings} openings
                    </span>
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
                      var matched = isSkillMatch(skill);
                      return (
                        <span key={j} className={
                          "text-xs px-2 py-1 rounded " +
                          (matched
                            ? "bg-green-100 text-green-700 font-medium"
                            : "bg-blue-50 text-blue-700")
                        }>
                          {matched ? "✓ " : ""}{skill}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={function() { handleApply(item); }}
                      disabled={applied[item._id]}
                      className={
                        "flex-1 py-2 rounded-lg text-sm font-medium transition " +
                        (applied[item._id]
                          ? "bg-green-100 text-green-700 cursor-not-allowed"
                          : "bg-blue-700 text-white hover:bg-blue-800")
                      }
                    >
                      {applied[item._id] ? "✅ Applied!" : "Apply Now"}
                    </button>
                    <a
                      href="/recommendations"
                      className="px-4 py-2 rounded-lg text-sm font-medium border border-blue-700 text-blue-700 hover:bg-blue-50 transition"
                    >
                      🤖 AI Match
                    </a>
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

export default Internships;
