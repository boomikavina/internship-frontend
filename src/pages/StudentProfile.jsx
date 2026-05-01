import { useState } from "react";
import axios from "axios";

function StudentProfile() {
  const [form, setForm] = useState({
    college: "",
    degree: "",
    cgpa: "",
    skills: "",
    location: "",
    interests: "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [message,    setMessage]    = useState("");
  const [loading,    setLoading]    = useState(false);

  const handleChange = function(e) {
    setForm(Object.assign({}, form, { [e.target.name]: e.target.value }));
  };

  const handleSubmit = async function(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = new FormData();
    Object.keys(form).forEach(function(key) {
      data.append(key, form[key]);
    });
    if (resumeFile) {
      data.append("resume", resumeFile);
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first!");
        setLoading(false);
        window.location.href = "/";
        return;
      }

      // Step 1 - save profile
      const saveRes = await axios.post(
        "https://internship-backend-colm.onrender.com/api/student/profile",
        data,
        {
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Step 2 - if resume uploaded parse skills automatically
      if (resumeFile && saveRes.data.profile && saveRes.data.profile.resume) {
        setMessage("Resume uploaded! Extracting skills with AI...");
        try {
          const parseRes = await axios.post(
            "https://ai-engine-mpus.onrender.com/parse-resume",
            { resume_url: saveRes.data.profile.resume }
          );

          if (parseRes.data.skills && parseRes.data.skills.length > 0) {
            setMessage(
              "Skills extracted from resume: " +
              parseRes.data.skills.join(", ") +
              " — Loading recommendations..."
            );
          } else {
            setMessage("Profile saved! Loading recommendations...");
          }

        } catch (parseErr) {
          console.log("Resume parse failed:", parseErr.message);
          setMessage("Profile saved! Loading recommendations...");
        }

      } else {
        setMessage("Profile saved! Loading recommendations...");
      }

      setLoading(false);

      // Step 3 - redirect to recommendations
      setTimeout(function() {
        window.location.href = "/recommendations";
      }, 2000);

    } catch (err) {
      setLoading(false);
      setMessage("Error saving profile. Please try again.");
      console.log("Error:", err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">

        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          Student Profile
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Fill this so our AI can match you to the best internships
        </p>

        {message && (
          <div className={
            "text-sm px-4 py-3 rounded mb-4 " +
            (message.includes("Error")
              ? "bg-red-50 text-red-600"
              : "bg-blue-50 text-blue-700")
          }>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">College name</label>
              <input
                name="college"
                value={form.college}
                onChange={handleChange}
                placeholder="Mepco Schlenk Engineering College"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Degree</label>
              <input
                name="degree"
                value={form.degree}
                onChange={handleChange}
                placeholder="B.Tech AI&DS"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">CGPA</label>
              <input
                name="cgpa"
                value={form.cgpa}
                onChange={handleChange}
                placeholder="8.5"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Preferred location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Chennai, Remote"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Skills <span className="text-gray-400">(comma separated)</span>
            </label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="Python, SQL, Machine Learning, Data Science, AI, pandas"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <p className="text-xs text-gray-400 mt-1">
              Tip: Add more skills for better AI match scores!
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Interests <span className="text-gray-400">(what kind of internships?)</span>
            </label>
            <input
              name="interests"
              value={form.interests}
              onChange={handleChange}
              placeholder="Data Science, AI, Machine Learning, Web Development"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <p className="text-xs text-gray-400 mt-1">
              Tip: Add more interests for better recommendations!
            </p>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Upload Resume <span className="text-gray-400">(PDF only)</span>
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={function(e) { setResumeFile(e.target.files[0]); }}
              className="w-full text-sm text-gray-500 file:mr-3 file:py-1 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p className="text-xs text-gray-400 mt-1">
              AI will automatically extract your skills from resume!
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={
              "py-3 rounded-lg text-sm font-medium transition " +
              (loading
                ? "bg-blue-400 text-white cursor-not-allowed"
                : "bg-blue-700 text-white hover:bg-blue-800")
            }
          >
            {loading ? "Saving..." : "Save Profile & Get AI Recommendations"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default StudentProfile;
