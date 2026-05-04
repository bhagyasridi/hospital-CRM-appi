import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Doctors() {
  const [sel, setSel] = useState(null);
  const navigate = useNavigate();

  const doctors = [
    { name:"Dr. Priya Sharma", dept:"Cardiology", initials:"PS", exp:"18 yrs", edu:"AIIMS Delhi", rating:4.9, about:"Pioneered minimally invasive cardiac procedures in AP.", color:"#fb923c" },
    { name:"Dr. Arjun Mehta", dept:"Neurology", initials:"AM", exp:"14 yrs", edu:"CMC Vellore", rating:4.8, about:"Expert in deep brain stimulation.", color:"#fbbf24" },
    { name:"Dr. Lakshmi Rao", dept:"Oncology", initials:"LR", exp:"20 yrs", edu:"NIMHANS", rating:4.9, about:"National award recipient.", color:"#f87171" },
    { name:"Dr. Vikram Singh", dept:"Orthopedics", initials:"VS", exp:"12 yrs", edu:"PGI Chandigarh", rating:4.7, about:"Joint replacement specialist.", color:"#a78bfa" },
    { name:"Dr. Ananya Das", dept:"Pediatrics", initials:"AD", exp:"10 yrs", edu:"JIPMER", rating:4.8, about:"NICU specialist.", color:"#34d399" },
    { name:"Dr. Ravi Kumar", dept:"Radiology", initials:"RK", exp:"16 yrs", edu:"AFMC Pune", rating:4.6, about:"AI-assisted diagnostics expert.", color:"#38bdf8" }
  ];

  return (
    <div style={{ background:"#0c0800", minHeight:"100vh", padding:"2rem" }}>

      <h1 style={{ color:"#fff", marginBottom:"2rem" }}>
        Meet the Doctors
      </h1>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",
        gap:"1.5rem"
      }}>
        
        {doctors.map((d,i)=>(
          <div key={i}
            onClick={()=>setSel(sel===i?null:i)}
            style={{
              border:"1px solid #333",
              padding:"1.5rem",
              borderRadius:"10px",
              cursor:"pointer"
            }}
          >

            <h3 style={{ color:"#fff" }}>{d.name}</h3>
            <p style={{ color:d.color }}>{d.dept}</p>

            {sel===i && (
              <>
                <p style={{ color:"#aaa" }}>{d.about}</p>

                <button
                  onClick={(e)=>{
                    e.stopPropagation();
                    navigate("/appointment");
                  }}
                  style={{
                    marginTop:"10px",
                    background:d.color,
                    border:"none",
                    padding:"8px 12px",
                    cursor:"pointer"
                  }}
                >
                  Book Appointment
                </button>
              </>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}