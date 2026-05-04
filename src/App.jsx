import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import Signup from "./pages/Signup";
import RequireFirebaseAuth from "./auth/RequireFirebaseAuth";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";

export default function App() {
  return (
   <div style={{
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh"
}}>
      
      <Nav />

      {/* Page content */}
      
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/services" element={<Services />} />
  <Route path="/doctors" element={<Doctors />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/appointment" element={<Appointment />} />

  <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route element={<RequireFirebaseAuth allowRoles={["admin"]} />}>
  <Route path="/admin" element={<AdminDashboard />} />
</Route>

<Route element={<RequireFirebaseAuth allowRoles={["staff"]} />}>
  <Route path="/staff" element={<StaffDashboard />} />
</Route>

<Route element={<RequireFirebaseAuth allowRoles={["doctor"]} />}>
  <Route path="/doctor" element={<DoctorDashboard />} />
</Route>

<Route element={<RequireFirebaseAuth allowRoles={["patient"]} />}>
  <Route path="/patient" element={<PatientDashboard />} />
</Route>
</Routes>
      <Footer /> 
    </div>
  );
}