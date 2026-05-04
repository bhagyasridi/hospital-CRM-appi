import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const [hover, setHover] = useState(null);
  const navigate = useNavigate();

  const services = [
    { icon:"❤️", title:"Cardiology", color:"#f87171", bg:"rgba(248,113,113,.08)", desc:"Cath labs, cardiac ICU, arrhythmia management, open-heart surgery." },
    { icon:"🧠", title:"Neurology", color:"#a78bfa", bg:"rgba(167,139,250,.08)", desc:"Stroke, epilepsy, Parkinson's, brain tumor, and spine disorder care." },
    { icon:"🦴", title:"Orthopedics", color:"#fbbf24", bg:"rgba(251,191,36,.08)", desc:"Joint replacement, sports injury, spine surgery, physiotherapy." },
    { icon:"👶", title:"Pediatrics", color:"#34d399", bg:"rgba(52,211,153,.08)", desc:"NICU, PICU, vaccination, developmental care for newborns to teens." },
    { icon:"🔬", title:"Oncology", color:"#f472b6", bg:"rgba(244,114,182,.08)", desc:"Chemotherapy, radiation, immunotherapy, palliative care." },
    { icon:"🩺", title:"General Medicine", color:"#38bdf8", bg:"rgba(56,189,248,.08)", desc:"Diagnosis and treatment of health conditions." },
    { icon:"🏥", title:"Emergency", color:"#fb923c", bg:"rgba(251,146,60,.08)", desc:"24/7 trauma center and critical care." },
    { icon:"🧬", title:"Diagnostics", color:"#86efac", bg:"rgba(134,239,172,.08)", desc:"MRI, CT, PET, pathology — same-day reports." }
  ];

  return (
    <div style={{ background:"#020f0a", minHeight:"100vh", fontFamily:"system-ui,sans-serif" }}>

      <style>{`
        @keyframes popIn{
          from{opacity:0;transform:scale(.94)}
          to{opacity:1;transform:none}
        }
      `}</style>

      {/* header */}
      <div style={{ padding:"3rem", background:"rgba(52,211,153,.02)" }}>
        <h1 style={{ color:"#fff" }}>Medical Services</h1>
        <p style={{ color:"rgba(255,255,255,.4)" }}>
          World-class equipment and specialists.
        </p>
      </div>

      {/* services grid */}
      <div style={{ padding:"2rem" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:"1rem" }}>
          
          {services.map((s,i)=>(
            <div key={i}
              onMouseEnter={()=>setHover(i)}
              onMouseLeave={()=>setHover(null)}
              style={{
                background: hover===i ? s.bg : "#111",
                border:"1px solid #333",
                padding:"1.5rem",
                borderRadius:"10px"
              }}
            >
              <h3 style={{ color:"#fff" }}>{s.title}</h3>
              <p style={{ color:"#aaa" }}>{s.desc}</p>

              <button
                onClick={() => navigate("/appointment")}
                style={{
                  marginTop:"10px",
                  color:s.color,
                  border:`1px solid ${s.color}`,
                  background:"transparent",
                  padding:"5px 10px",
                  cursor:"pointer"
                }}
              >
                BOOK CONSULT
              </button>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}