import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc
} from "firebase/firestore";

import { onAuthStateChanged, signOut } from "firebase/auth";

export default function PatientDashboard() {
  const nav = useNavigate();

  const [page, setPage] = useState("dashboard");
  const [appointments, setAppointments] = useState([]);
  const [userName, setUserName] = useState("");

  // 🔥 GET LOGGED-IN USER NAME
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        nav("/login");
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const name = snap.data().name;
        setUserName(name);

        // 🔥 FETCH APPOINTMENTS USING NAME
        const q = query(
          collection(db, "appointments"),
          where("name", "==", name)
        );

        const unsub = onSnapshot(q, (snapshot) => {
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }));

          setAppointments(data);
        });

        return () => unsub();
      }
    });

    return () => unsubscribe();
  }, []);

  // 🔹 LOGOUT
  async function handleLogout() {
    await signOut(auth);
    nav("/login");
  }

  const MENU = [
    "dashboard",
    "book",
    "appointments",
    "doctors",
    "prescriptions",
    "reports",
    "billing",
    "profile"
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <div
        style={{
          width: 220,
          background: "#042C53",
          color: "#fff",
          padding: 20
        }}
      >
        <h2>Patient</h2>

        {MENU.map((m) => (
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
        <div
          style={{
            background: "#f1f5f9",
            padding: 15,
            borderBottom: "1px solid #ccc"
          }}
        >
          <h2>
            Welcome,{" "}
            <span style={{ color: "#1D9E75" }}>
              {userName || "Loading..."}
            </span>
          </h2>
        </div>

        {/* CONTENT */}
        <div style={{ padding: 20 }}>

          {/* DASHBOARD */}
          {page === "dashboard" && (
            <>
              <h3>Overview</h3>

              <div style={{ display: "flex", gap: 20 }}>
                <div style={{ border: "1px solid #ccc", padding: 20 }}>
                  <h4>My Appointments</h4>
                  <p>{appointments.length}</p>
                </div>
              </div>
            </>
          )}

          {/* BOOK */}
          {page === "book" && (
            <button onClick={() => nav("/appointment")}>
              Book Appointment
            </button>
          )}

          {/* APPOINTMENTS */}
          {page === "appointments" && (
            <>
              <h3>My Appointments</h3>

              {appointments.length === 0 ? (
                <p>No appointments found</p>
              ) : (
                appointments.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      border: "1px solid #ccc",
                      padding: 10,
                      marginBottom: 10
                    }}
                  >
                    <p><b>Name:</b> {a.name}</p>
                    <p><b>Department:</b> {a.dept}</p>
                    <p>{a.date} - {a.time}</p>
                    <p>Status: {a.status}</p>
                  </div>
                ))
              )}
            </>
          )}

          {/* OTHER SECTIONS */}
          {page === "doctors" && <p>Doctors coming soon</p>}
          {page === "prescriptions" && <p>Prescriptions coming soon</p>}
          {page === "reports" && <p>Reports coming soon</p>}
          {page === "billing" && <p>Billing coming soon</p>}
          {page === "profile" && <p>Profile coming soon</p>}

        </div>
      </div>
    </div>
  );
}