import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth, db } from "../firebase";
    import { doc, setDoc } from "firebase/firestore";


export default function Signup() {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
  setErr("");

  if (!name || !email || !password) {
    setErr("Please fill all fields");
    return;
  }

  try {
    setLoading(true);

    // 🔐 Create user
    const cred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // ✅ FIX: define user
    const user = cred.user;

    // 🗂 Save in Firestore
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: user.email,
      role: "patient"
    });

    alert("Signup successful 🎉");

    // 🚀 BETTER: direct login (no need login page)
    

  } catch (e) {
    setErr(e.message);
  } finally {
    setLoading(false);
  }
}

  return (
    <div style={{ padding: 24 }}>
      <h1>Patient Sign Up</h1>

      <div style={{ display: "grid", gap: 10, maxWidth: 320 }}>
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {err && <p style={{ color: "red" }}>{err}</p>}

        <button
          onClick={handleSignup}
          disabled={loading}
          style={{
            padding: "10px",
            background: "#22c55e",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            borderRadius: 6,
            fontWeight: 600,
          }}
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}