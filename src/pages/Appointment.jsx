import { useState } from "react";
import { db, auth } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

export default function Appointment() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name:"", phone:"", dept:"", date:"", time:"", notes:""
  });
  const [done, setDone] = useState(false);

  const DEPTS = ["Cardiology","Neurology","Orthopedics","Pediatrics","Oncology","Emergency","General Medicine","Diagnostics"];
  const TIMES = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];



async function saveAppointment() {
  console.log("Saving data:", form);   // 🔍

  const user = auth.currentUser;

  await addDoc(collection(db, "appointments"), {
    uid: user ? user.uid : null,
    name: form.name,
    phone: form.phone,
    dept: form.dept,
    date: form.date,
    time: form.time,
    status: "pending",
    createdAt: new Date()
  });
}

  return (
    <div style={{ background:"rgb(238, 243, 238)", minHeight:"100vh", padding:"2rem" }}>

      <h1>Appointment Booking</h1>

      {done ? (
        <div>
          <h2>Confirmed!</h2>
          <p>{form.name} - {form.dept} - {form.date} - {form.time}</p>

          <button onClick={()=>{
            setDone(false);
            setStep(0);
            setForm({ name:"", phone:"", dept:"", date:"", time:"", notes:"" });
          }}>
            Book Again
          </button>
        </div>
      ) : (
        <>
          {/* STEP 1 */}
          {step === 0 && (
            <>
              <input placeholder="Name" value={form.name}
                onChange={(e)=>setForm({...form, name:e.target.value})} />

              <input placeholder="Phone" value={form.phone}
                onChange={(e)=>setForm({...form, phone:e.target.value})} />
            </>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <div>
              {DEPTS.map(d=>(
                <button key={d} onClick={()=>setForm({...form, dept:d})}>
                  {d}
                </button>
              ))}
            </div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <>
              <input type="date" value={form.date}
                onChange={(e)=>setForm({...form, date:e.target.value})} />

              {TIMES.map(t=>(
                <button key={t} onClick={()=>setForm({...form, time:t})}>
                  {t}
                </button>
              ))}
            </>
          )}

          {/* STEP 4 */}
          {step === 3 && (
            <div>
              <p>Name: {form.name}</p>
              <p>Phone: {form.phone}</p>
              <p>Dept: {form.dept}</p>
              <p>Date: {form.date}</p>
              <p>Time: {form.time}</p>
            </div>
          )}

          {/* BUTTONS */}
          <div style={{ marginTop:"20px" }}>
            {step > 0 && <button onClick={()=>setStep(step-1)}>Back</button>}

           <button
  onClick={async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      console.log("CONFIRM CLICKED");   // 🔍 debug

      try {
        await saveAppointment();        // 🔥 SAVE
        console.log("SAVED SUCCESS");   // 🔍 debug
        setDone(true);
      } catch (e) {
        console.log("ERROR:", e.message);
      }
    }
  }}
>
  {step === 3 ? "Confirm" : "Next"}
</button>
          </div>
        </>
      )}
    </div>
  );
}