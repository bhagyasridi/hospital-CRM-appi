import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth, db, firebaseConfig } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  updateDoc,
  doc
} from "firebase/firestore";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";

import { initializeApp, getApps, getApp } from "firebase/app";

export default function AdminDashboard() {
  const nav = useNavigate();

  // ---------------- PAGE ----------------
  const [page, setPage] = useState("dashboard");

  // ---------------- USERS ----------------
  const [users, setUsers] = useState([]);
  const [patients, setPatients] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  // ---------------- DOCTORS ----------------
  const [doctors, setDoctors] = useState([]);
  const [doctorName, setDoctorName] = useState("");
  const [doctorEmail, setDoctorEmail] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [department, setDepartment] = useState("");
  const [timings, setTimings] = useState("");

  // ---------------- APPOINTMENTS ----------------
  const [appointments, setAppointments] = useState([]);

  // ---------------- FETCH USERS ----------------
  async function fetchUsers() {
    const snap = await getDocs(collection(db, "users"));

    const data = snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setUsers(data);
    setPatients(data.filter(u => u.role === "patient"));
  }

  // ---------------- FETCH DOCTORS ----------------
  async function fetchDoctors() {
    const snap = await getDocs(collection(db, "doctors"));

    const data = snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setDoctors(data);
  }

  useEffect(() => {
    fetchUsers();
    fetchDoctors();
  }, []);

  // ---------------- REALTIME APPOINTMENTS ----------------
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

  // ---------------- CREATE USER ----------------
  async function handleCreateUser() {
    if (!name || !email || !password || !role) {
      alert("Fill all fields");
      return;
    }

    try {
      const secondaryApp =
        getApps().find(app => app.name === "Secondary")
          ? getApp("Secondary")
          : initializeApp(firebaseConfig, "Secondary");

      const secondaryAuth = getAuth(secondaryApp);

      const cred = await createUserWithEmailAndPassword(
        secondaryAuth,
        email,
        password
      );

      await addDoc(collection(db, "users"), {
        uid: cred.user.uid,
        name,
        email,
        role,
        active: true
      });

      await secondaryAuth.signOut();

      alert("User created successfully");

      setName("");
      setEmail("");
      setPassword("");
      setRole("");

      fetchUsers();

    } catch (e) {
      alert(e.message);
    }
  }

  // ---------------- CREATE DOCTOR ----------------
  async function handleCreateDoctor() {
    if (!doctorName || !doctorEmail || !specialization || !department || !timings) {
      alert("Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "doctors"), {
        name: doctorName,
        email: doctorEmail,
        specialization,
        department,
        timings,
        available: true,
        createdAt: new Date()
      });

      alert("Doctor added");

      setDoctorName("");
      setDoctorEmail("");
      setSpecialization("");
      setDepartment("");
      setTimings("");

      fetchDoctors();
    } catch (e) {
      alert(e.message);
    }
  }

  // ---------------- UPDATE DOCTOR ----------------
  async function updateDoctor(id) {
    await updateDoc(doc(db, "doctors", id), {
      timings: "10AM - 4PM"
    });

    fetchDoctors();
  }

  // ---------------- LOGOUT ----------------
  async function handleLogout() {
    await signOut(auth);
    nav("/login");
  }

  // ---------------- MENU ----------------
  const MENU = [
    "dashboard",
    "users",
    "doctors",
    "patients",
    "appointments",
    "billing",
    "reports",
    "settings"
  ];

  return (
    <div style={{ display: "flex" }}>
      
      {/* SIDEBAR */}
      <div style={{ width: 220, background: "#042C53", color: "#fff", padding: 20 }}>
        <h2>Admin</h2>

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

        <button onClick={handleLogout} style={{ marginTop: 20, padding: 10 }}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 20 }}>
        <h1>{page.toUpperCase()}</h1>

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <p>Total Users: {users.length}</p>
            <p>Total Patients: {patients.length}</p>
            <p>Total Appointments: {appointments.length}</p>
          </>
        )}

        {/* USERS */}
        {page === "users" && (
          <>
            <h3>Create User</h3>

            <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />

            <select onChange={(e)=>setRole(e.target.value)}>
              <option value="">Select Role</option>
              <option value="doctor">Doctor</option>
              <option value="staff">Staff</option>
              <option value="management">Management</option>
              <option value="lab">Lab</option>
            </select>

            <button onClick={handleCreateUser}>Create</button>

            <h3>Users</h3>
            {users.map(u => (
              <div key={u.id}>{u.name} - {u.role}</div>
            ))}
          </>
        )}

        {/* DOCTORS */}
        {page === "doctors" && (
          <>
            <h3>Add Doctor</h3>

            <input placeholder="Name" value={doctorName} onChange={(e)=>setDoctorName(e.target.value)} />
            <input placeholder="Email" value={doctorEmail} onChange={(e)=>setDoctorEmail(e.target.value)} />
            <input placeholder="Specialization" value={specialization} onChange={(e)=>setSpecialization(e.target.value)} />
            <input placeholder="Department" value={department} onChange={(e)=>setDepartment(e.target.value)} />
            <input placeholder="Timings" value={timings} onChange={(e)=>setTimings(e.target.value)} />

            <button onClick={handleCreateDoctor}>Add Doctor</button>

            <h3>Doctors</h3>
            {doctors.map(d => (
              <div key={d.id}>
                {d.name} - {d.department} - {d.timings}
                <button onClick={()=>updateDoctor(d.id)}>Update</button>
              </div>
            ))}
          </>
        )}

        {/* PATIENTS */}
        {page === "patients" && (
          patients.map(p => (
            <div key={p.id}>{p.name} - {p.email}</div>
          ))
        )}

        {/* APPOINTMENTS */}
        {page === "appointments" && (
          appointments.map(a => (
            <div key={a.id}>
              {a.name} - {a.dept} - {a.time} ({a.status})
            </div>
          ))
        )}

        {/* OTHER */}
        {page === "billing" && <p>Billing Module</p>}
        {page === "reports" && <p>Reports Module</p>}
        {page === "settings" && <p>Settings Module</p>}
      </div>
    </div>
  );
}