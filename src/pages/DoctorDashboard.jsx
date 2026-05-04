import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function DoctorDashboard() {
  const nav = useNavigate();

  const [page, setPage] = useState("dashboard");
  const [appointments, setAppointments] = useState([]);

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
  const uniquePatients = new Set(
  appointments.map(a => a.phone)   // or use patientEmail if available
);

const patientCount = uniquePatients.size;

  // 🔹 UPDATE STATUS
  async function updateStatus(id, status) {
    await updateDoc(doc(db, "appointments", id), { status });
  }

  // 🔹 LOGOUT
  async function handleLogout() {
    await signOut(auth);
    nav("/login");
  }

  const MENU = [
    "dashboard",
    "appointments",
    "patients",
    "prescriptions",
    "reports",
    "schedule",
    "profile"
  ];
  const uniquePatientsMap = {};

appointments.forEach(a => {
  if (!uniquePatientsMap[a.phone]) {
    uniquePatientsMap[a.phone] = {
      name: a.name,
      phone: a.phone,
      dept: a.dept
    };
  }
});

const patients = Object.values(uniquePatientsMap);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <div style={{ width: 220, background: "#042C53", color: "#fff", padding: 20 }}>
        <h2>Doctor</h2>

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

          {page === "dashboard" && (
  <>
    <h3>Overview</h3>

    <div style={{ display: "flex", gap: 20 }}>

      <div style={{ padding: 20, border: "1px solid #ccc" }}>
        <h4>Total Appointments</h4>
        <p>{appointments.length}</p>
      </div>

      <div style={{ padding: 20, border: "1px solid #ccc" }}>
        <h4>Total Patients</h4>
        <p>{patientCount}</p>
      </div>

    </div>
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
                  <div key={a.id} style={{
                    border: "1px solid #ccc",
                    padding: 10,
                    marginBottom: 10
                  }}>
                    <p><b>Patient:</b> {a.name}</p>
                    <p><b>Dept:</b> {a.dept}</p>
                    <p><b>Date:</b> {a.date}</p>
                    <p><b>Time:</b> {a.time}</p>
                    <p><b>Status:</b> {a.status}</p>

                    <button onClick={() => updateStatus(a.id, "approved")}>
                      Approve
                    </button>

                    <button onClick={() => updateStatus(a.id, "completed")}>
                      Complete
                    </button>
                  </div>
                ))
              )}
            </>
          )}

         {page === "patients" && (
  <>
    <h3>Patients</h3>

    {patients.length === 0 ? (
      <p>No patients found</p>
    ) : (
      patients.map((p, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10
          }}
        >
          <p><b>Name:</b> {p.name}</p>
          <p><b>Phone:</b> {p.phone}</p>
          <p><b>Department:</b> {p.dept}</p>
        </div>
      ))
    )}
  </>
)}

          {/* PRESCRIPTIONS */}
          {page === "prescriptions" && (
            <p>Prescription module coming soon</p>
          )}

          {/* REPORTS */}
          {page === "reports" && (
            <p>Reports module coming soon</p>
          )}

          {/* SCHEDULE */}
          {page === "schedule" && (
            <p>Schedule management coming soon</p>
          )}

          {/* PROFILE */}
          {page === "profile" && (
            <p>Doctor profile page</p>
          )}

        </div>
      </div>
    </div>
  );
}