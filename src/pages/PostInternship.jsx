import { useState } from "react";
import axios from "axios";

function PostInternship() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    sector: "",
    duration: "",
    stipend: "",
    skills_required: "",
    description: "",
    openings: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = function(e) {
    setForm(Object.assign({}, form, { [e.target.name]: e.target.value }));
  };

  const handleSubmit = async function(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login first!");
        setLoading(false);
        window.location.href = "/";
        return;
      }

      await axios.post(
        "https://internship-backend-colm.onrender.com/api/company/internship",
        form,
        { headers: { Authorization: "Bearer " + token } }
      );

      setMessage("Internship posted successfully!");
      setLoading(false);

      setTimeout(function() {
        window.location.href = "/company-dashboard";
      }, 1500);

    } catch (err) {
      setLoading(false);
      setMessage("Error posting internship. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-8">

        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          Post Internship
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Fill details so AI can match the right students
        </p>

        {message && (
          <div className={
            "text-sm px-4 py-3 rounded mb-4 " +
            (message.includes("Error")
              ? "bg-red-50 text-red-600"
              : "bg-green-50 text-green-700")
          }>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Job Title</label>
              <input
                name="title"
                required
                value={form.title}
                onChange={handleChange}
                placeholder="Data Science Intern"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Company Name</label>
              <input
                name="company"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="TCS"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Chennai, Remote"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Sector</label>
              <select
                name="sector"
                value={form.sector}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select sector</option>
                <option value="IT">IT</option>
                <option value="Data Science">Data Science</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="Finance">Finance</option>
                <option value="Research">Research</option>
                <option value="Security">Security</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Duration</label>
              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Select duration</option>
                <option value="1 month">1 month</option>
                <option value="2 months">2 months</option>
                <option value="3 months">3 months</option>
                <option value="6 months">6 months</option>
                <option value="1 year">1 year</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Stipend</label>
              <input
                name="stipend"
                value={form.stipend}
                onChange={handleChange}
                placeholder="10,000/month"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Skills Required <span className="text-gray-400">(space separated)</span>
            </label>
            <input
              name="skills_required"
              value={form.skills_required}
              onChange={handleChange}
              placeholder="Python Machine Learning SQL pandas"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="Describe what intern will work on..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Number of Openings</label>
            <input
              name="openings"
              type="number"
              value={form.openings}
              onChange={handleChange}
              placeholder="5"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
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
            {loading ? "Posting..." : "Post Internship"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default PostInternship;