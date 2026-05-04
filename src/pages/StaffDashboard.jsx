import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot
} from "firebase/firestore";

import { signOut } from "firebase/auth";

export default function StaffDashboard() {
  const nav = useNavigate();

  const [page, setPage] = useState("dashboard");
  const [appointments, setAppointments] = useState([]);

  // 🔹 Patient form
  const [patient, setPatient] = useState({
    name: "",
    phone: "",
    email: ""
  });

  // 🔥 FETCH APPOINTMENTS
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "appointments"), (snap) => {
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setAppointments(data);
    });

    return () => unsub();
  }, []);

  // 🔹 REGISTER PATIENT
  async function handleRegisterPatient() {
    if (!patient.name || !patient.phone || !patient.email) {
      alert("Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "patients"), {
        ...patient,
        createdAt: new Date()
      });

      alert("Patient registered");

      setPatient({
        name: "",
        phone: "",
        email: ""
      });

    } catch (e) {
      alert(e.message);
    }
  }

  // 🔹 LOGOUT
  async function handleLogout() {
    await signOut(auth);
    nav("/login");
  }

  const MENU = [
    "dashboard",
    "register",
    "appointments",
    "billing",
    "reports",
    "profile"
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{
        width: 220,
        background: "#042C53",
        color: "#fff",
        padding: 20
      }}>
        <h2>Staff</h2>

        {MENU.map(m => (
          <div
            key={m}
            style={{
              padding: 10,
              cursor: "pointer",
              background: page === m ? "#1D9E75" : "transparent"
            }}
            onClick={() => setPage(m)}
          >
            {m.toUpperCase()}
          </div>
        ))}

        <button onClick={handleLogout} style={{ marginTop: 20 }}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1 }}>

        {/* NAVBAR */}
        <div style={{
          background: "#f1f5f9",
          padding: 15,
          borderBottom: "1px solid #ccc"
        }}>
          <h2>{page.toUpperCase()}</h2>
        </div>

        {/* CONTENT */}
        <div style={{ padding: 20 }}>

          {/* DASHBOARD */}
          {page === "dashboard" && (
            <>
              <h3>Overview</h3>
              <p>Total Appointments: {appointments.length}</p>
            </>
          )}

          {/* REGISTER PATIENT */}
          {page === "register" && (
            <>
              <h3>Register Patient</h3>

              <input
                placeholder="Name"
                value={patient.name}
                onChange={(e) =>
                  setPatient({ ...patient, name: e.target.value })
                }
              />

              <input
                placeholder="Phone"
                value={patient.phone}
                onChange={(e) =>
                  setPatient({ ...patient, phone: e.target.value })
                }
              />

              <input
                placeholder="Email"
                value={patient.email}
                onChange={(e) =>
                  setPatient({ ...patient, email: e.target.value })
                }
              />

              <button onClick={handleRegisterPatient}>
                Register
              </button>
            </>
          )}

          {/* APPOINTMENTS */}
          {page === "appointments" && (
            <>
              <h3>Appointments</h3>

              {appointments.length === 0 ? (
                <p>No appointments</p>
              ) : (
                appointments.map(a => (
                  <div
                    key={a.id}
                    style={{
                      border: "1px solid #ccc",
                      padding: 10,
                      marginBottom: 10
                    }}
                  >
                    <p><b>Name:</b> {a.name}</p>
                    <p><b>Dept:</b> {a.dept}</p>
                    <p>{a.date} - {a.time}</p>
                    <p>Status: {a.status}</p>
                  </div>
                ))
              )}
            </>
          )}

          {/* BILLING */}
          {page === "billing" && (
            <p>Billing module coming soon</p>
          )}

          {/* REPORTS */}
          {page === "reports" && (
            <p>Reports module coming soon</p>
          )}

          {/* PROFILE */}
          {page === "profile" && (
            <p>Profile page coming soon</p>
          )}

        </div>
      </div>
    </div>
  );
}