import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login                from "./pages/Login";
import Register             from "./pages/Register";
import StudentProfile       from "./pages/StudentProfile";
import Recommendations      from "./pages/Recommendations";
import CompanyDashboard     from "./pages/CompanyDashboard";
import PostInternship       from "./pages/PostInternship";
import Internships          from "./pages/Internships";
import AdminPanel           from "./pages/AdminPanel";
import MyApplications       from "./pages/MyApplications";
import CompanyApplications  from "./pages/CompanyApplications";
import Navbar               from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"                     element={<Login />} />
        <Route path="/register"             element={<Register />} />
        <Route path="/profile"              element={<StudentProfile />} />
        <Route path="/recommendations"      element={<Recommendations />} />
        <Route path="/company-dashboard"    element={<CompanyDashboard />} />
        <Route path="/post-internship"      element={<PostInternship />} />
        <Route path="/internships"          element={<Internships />} />
        <Route path="/admin"                element={<AdminPanel />} />
        <Route path="/my-applications"      element={<MyApplications />} />
        <Route path="/company-applications" element={<CompanyApplications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;