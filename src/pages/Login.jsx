import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [err, setErr] = useState("");

  async function handleLogin() {
    setErr("");

    if (!email || !password || !role) {
      setErr("Please fill all fields");
      return;
    }

    try {
      // 🔐 Step 1: Firebase login
      const cred = await signInWithEmailAndPassword(auth, email, password);

      // 🗂 Step 2: Fetch role from Firestore
      const snap = await getDoc(doc(db, "users", cred.user.uid));
      const actualRole = snap.exists() ? snap.data().role : null;
        const role = actualRole;
      if (!actualRole) {
        setErr("No role assigned. Contact admin.");
        return;
      }

      // ⚠️ Step 3: Compare selected role vs actual role
    if (role !== actualRole) {
  setErr("Selected role does not match your account");
  return;
}
      

      // 🚀 Step 4: Redirect
      if (role === "admin") nav("/admin");
      else if (role === "doctor") nav("/doctor");
      else if (role === "staff") nav("/staff");
     
      else if (role === "nurse") nav("/nurse");
      else if (role === "lab") nav("/lab");
     else if (role === "patient") nav("/patient");

    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Login</h1>

      <div style={{ display: "grid", gap: 10, maxWidth: 300 }}>
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 👇 Role Dropdown */}
        <select onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="doctor">Doctor</option>
          <option value="staff">Staff</option>
         
         
          <option value="patient">Patient</option>
        </select>

        {err && <p style={{ color: "red" }}>{err}</p>}

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}