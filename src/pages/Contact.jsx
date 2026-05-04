import { useState } from "react";


export default function Contact() {
  const [form, setForm] = useState({ name:"", email:"", msg:"" });
  const [sent, setSent] = useState(false);

  const baseInp = {
    width:"100%",
    padding:"12px 0",
    background:"transparent",
    border:"none",
    borderBottom:"1px solid rgba(244,114,182,.22)",
    color:"#fff",
    fontSize:15,
    outline:"none"
  };

  return (
    <div style={{ background:"#080612", minHeight:"100vh", padding:"2rem" }}>

      <style>{`.ci:focus{border-bottom-color:#f472b6!important;}`}</style>

      <h1 style={{ color:"#fff", marginBottom:"2rem" }}>
        Contact Us
      </h1>

      {sent ? (
        <div>
          <h2 style={{ color:"#f472b6" }}>Message Sent!</h2>
          <button onClick={()=>{
            setSent(false);
            setForm({ name:"", email:"", msg:"" });
          }}>
            Send Again
          </button>
        </div>
      ) : (
        <>
          <input
            className="ci"
            placeholder="Name"
            value={form.name}
            onChange={(e)=>setForm({...form, name:e.target.value})}
            style={baseInp}
          />

          <input
            className="ci"
            placeholder="Email"
            value={form.email}
            onChange={(e)=>setForm({...form, email:e.target.value})}
            style={baseInp}
          />

          <textarea
            className="ci"
            placeholder="Message"
            value={form.msg}
            onChange={(e)=>setForm({...form, msg:e.target.value})}
            style={{ ...baseInp, marginTop:"1rem" }}
          />

          <button
           onClick={()=>{
  if(form.name && form.email && form.msg){
    addLead({ name: form.name, email: form.email, msg: form.msg });
    setSent(true);
  }
}}
            style={{ marginTop:"1rem" }}
          >
            Send Message
          </button>
        </>
      )}

    </div>
  );
}