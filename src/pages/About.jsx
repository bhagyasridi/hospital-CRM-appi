import { useState } from "react";

export default function About() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    ["What are visiting hours?","General: 10 AM–12 PM and 5–7 PM daily. ICU: 15 minutes twice daily with prior nurse approval."],
    ["Do you accept insurance?","Yes — Star Health, HDFC Ergo, ICICI Lombard, Ayushman Bharat, and all major providers."],
    ["Are second opinions available?","Yes. We run a dedicated tumor board and specialist multi-opinion consultation service."],
    ["Is emergency care 24/7?","Always. Trauma specialists, emergency nurses, and full diagnostics around the clock."]
  ];

  const timeline = [
    ["1994","Founded with 50 beds, Visakhapatnam"],
    ["2002","NABH Accreditation achieved"],
    ["2010","Expanded to 200 beds, new ICU block"],
    ["2018","380-bed super-speciality campus launched"],
    ["2024","JCI pathway initiated · 100+ specialists"]
  ];

  const values = [
    ["🤝","Compassion","Patient-first care in every interaction"],
    ["🔬","Innovation","Cutting-edge diagnostics & treatment"],
    ["🌍","Accessibility","Affordable world-class healthcare"],
    ["🏆","Excellence","NABH-certified quality standards"]
  ];

  return (
    <div style={{  background:"#072464f3", minHeight:"100vh", fontFamily:"DM Sans, Georgia, sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes fadeSlide {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:none; }
        }
        @keyframes ping {
          0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.5); }
          70%      { box-shadow: 0 0 0 6px rgba(239,68,68,0); }
        }

        .ab-val:hover {
          border-color: #0077b6 !important;
          background: #eff6ff !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0,119,182,.10);
        }
        .faq-btn:hover {
          background: #eff6ff !important;
          color: #0077b6 !important;
        }
        .timeline-dot {
          width: 10px; height: 10px; border-radius: 50%;
          background: #0077b6;
          flex-shrink: 0;
          margin-top: 5px;
          box-shadow: 0 0 0 3px rgba(0,119,182,.15);
        }
      `}</style>

      {/* subtle dot grid */}
      <div style={{
        position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
       
        backgroundSize:"32px 32px", opacity:.45,
      }}/>
      {/* soft glow */}
      <div style={{
        position:"fixed", top:"5%", right:"0%", width:500, height:500,
        zIndex:0, pointerEvents:"none", borderRadius:"50%",
        
      }}/>

      {/* ── Hero header ── */}
      <div style={{
        position:"relative", zIndex:1,
        background:"#072464f3",
        borderBottom:"1px solid #e2e8f0",
        padding:"4rem 2rem 3rem",
        boxShadow:"0 2px 12px rgba(0,0,0,.04)"
      }}>
        <div style={{ maxWidth:1100, margin:"0 auto", animation:"fadeSlide .7s ease both" }}>

          {/* breadcrumb badge */}
          <div style={{
            display:"inline-flex", alignItems:"center", gap:8,
            background:"#eff6ff", border:"1px solid #bfdbfe",
            borderRadius:20, padding:"5px 14px", marginBottom:"1.6rem"
          }}>
            <span style={{
              width:7, height:7, borderRadius:"50%",
              background:"#0077b6", boxShadow:"0 0 8px rgba(0,119,182,.4)",
              display:"inline-block"
            }}/>
            <span style={{ color:"#0077b6", fontSize:11, letterSpacing:2,
              textTransform:"uppercase", fontFamily:"monospace", fontWeight:600 }}>
              Our Story · Since 1994
            </span>
          </div>

          <h1 style={{
            fontFamily:"'Playfair Display', Georgia, serif",
            fontSize:"clamp(2rem,5vw,3.6rem)",
            color:"#0a1628", fontWeight:900, lineHeight:1.1, margin:0
          }}>
            A Legacy of <em style={{ color:"#0077b6", fontStyle:"italic" }}>Healing.</em>
          </h1>

          <p style={{
            color:"#64748b", fontSize:16, lineHeight:1.8,
            maxWidth:620, marginTop:"1rem", marginBottom:0
          }}>
            Queen's NRI Hospital has been Visakhapatnam's most trusted super-speciality hospital
            for over three decades — NABH accredited, internationally recognised, and driven by
            compassion.
          </p>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{
        position:"relative", zIndex:1,
        maxWidth:1100, margin:"0 auto",
        padding:"3rem 2rem",
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",
        gap:"3rem"
      }}>

        {/* ── LEFT: Story + Timeline ── */}
        <div>

          {/* pull quote */}
          <div style={{
            borderLeft:"4px solid #0077b6",
            paddingLeft:"1.25rem",
            marginBottom:"1.8rem",
            background:"#fff",
            padding:"1.25rem 1.25rem 1.25rem 1.5rem",
            borderRadius:"0 12px 12px 0",
            border:"1px solid #e2e8f0",
            borderLeft:"4px solid #0077b6",
            boxShadow:"0 2px 8px rgba(0,0,0,.04)"
          }}>
            <p style={{
              color:"#334155", fontSize:16, lineHeight:1.9,
              margin:0, fontStyle:"italic", fontFamily:"'Playfair Display',serif"
            }}>
              "Founded with the vision of bringing world-class healthcare to coastal Andhra Pradesh,
              Queen's NRI Hospital began as a 50-bed facility and has grown into the region's most
              preferred super-speciality referral centre."
            </p>
          </div>

          <p style={{
            color:"#64748b", fontSize:15, lineHeight:1.85, marginBottom:"2.5rem"
          }}>
            Today we operate a 380-bed campus in Seethammadara with 100+ internationally
            acclaimed doctors across 20+ specialities, 6 specialised ICUs, round-the-clock
            emergency care, and state-of-the-art diagnostics — all under one NABH-accredited roof.
          </p>

          {/* Timeline */}
          <div style={{
            background:"#fff",
            border:"1px solid #e2e8f0",
            borderRadius:14, padding:"1.5rem",
            boxShadow:"0 2px 12px rgba(0,0,0,.05)"
          }}>
            <div style={{
              fontSize:11, letterSpacing:2, color:"#94a3b8",
              textTransform:"uppercase", fontFamily:"monospace",
              fontWeight:600, marginBottom:"1.25rem"
            }}>// MILESTONES</div>

            <div style={{ position:"relative", paddingLeft:24 }}>
              {/* vertical line */}
              <div style={{
                position:"absolute", left:4, top:6, bottom:6,
                width:2, background:"#e2e8f0", borderRadius:999
              }}/>

              {timeline.map(([yr,ev], i) => (
                <div key={yr} style={{
                  display:"flex", gap:14, marginBottom: i < timeline.length-1 ? 20 : 0,
                  position:"relative"
                }}>
                  <div className="timeline-dot" style={{ position:"relative", zIndex:1 }}/>
                  <div>
                    <div style={{
                      color:"#0077b6", fontWeight:700, fontSize:13,
                      fontFamily:"monospace", marginBottom:2
                    }}>{yr}</div>
                    <div style={{ color:"#475569", fontSize:14 }}>{ev}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: Values + FAQ ── */}
        <div>

          {/* Core Values */}
          <div style={{
            background:"#fff", border:"1px solid #e2e8f0",
            borderRadius:14, padding:"1.5rem", marginBottom:"2rem",
            boxShadow:"0 2px 12px rgba(0,0,0,.05)"
          }}>
            <div style={{
              fontSize:11, letterSpacing:2, color:"#94a3b8",
              textTransform:"uppercase", fontFamily:"monospace",
              fontWeight:600, marginBottom:"1.25rem"
            }}>// CORE VALUES</div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {values.map(([ico, val, desc]) => (
                <div key={val} className="ab-val" style={{
                  border:"1px solid #e2e8f0",
                  borderRadius:12, padding:"1.1rem",
                  textAlign:"center", transition:"all .2s",
                  cursor:"default", background:"#fafbfc"
                }}>
                  <div style={{ fontSize:26, marginBottom:6 }}>{ico}</div>
                  <div style={{
                    color:"#0a1628", fontWeight:700, fontSize:14, marginBottom:4
                  }}>{val}</div>
                  <div style={{ color:"#94a3b8", fontSize:12, lineHeight:1.5 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div style={{
            display:"grid", gridTemplateColumns:"repeat(3,1fr)",
            gap:10, marginBottom:"2rem"
          }}>
            {[["380+","Beds"],["100+","Specialists"],["30+","Years"]].map(([v,l])=>(
              <div key={l} style={{
                background:"#fff", border:"1px solid #e2e8f0",
                borderRadius:12, padding:"1rem", textAlign:"center",
                boxShadow:"0 1px 6px rgba(0,0,0,.04)"
              }}>
                <div style={{
                  fontFamily:"'Playfair Display',serif",
                  fontSize:"1.7rem", fontWeight:800, color:"#0077b6"
                }}>{v}</div>
                <div style={{
                  fontSize:11, color:"#94a3b8", textTransform:"uppercase",
                  letterSpacing:1, marginTop:2
                }}>{l}</div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div style={{
            background:"#fff", border:"1px solid #e2e8f0",
            borderRadius:14, overflow:"hidden",
            boxShadow:"0 2px 12px rgba(0,0,0,.05)"
          }}>
            <div style={{
              fontSize:11, letterSpacing:2, color:"#94a3b8",
              textTransform:"uppercase", fontFamily:"monospace",
              fontWeight:600, padding:"1.25rem 1.5rem",
              borderBottom:"1px solid #f1f5f9"
            }}>// FAQ</div>

            {faqs.map(([q,a], i) => (
              <div key={i} style={{ borderBottom: i < faqs.length-1 ? "1px solid #f1f5f9" : "none" }}>
                <button
                  className="faq-btn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width:"100%", textAlign:"left",
                    padding:"1rem 1.5rem",
                    background:"transparent", border:"none",
                    cursor:"pointer", display:"flex",
                    justifyContent:"space-between", alignItems:"center",
                    color:"#334155", fontSize:14, fontWeight:600,
                    fontFamily:"DM Sans, sans-serif",
                    transition:"all .15s"
                  }}
                >
                  <span>{q}</span>
                  <span style={{
                    width:22, height:22, borderRadius:"50%",
                    background: openFaq === i ? "#0077b6" : "#f1f5f9",
                    color: openFaq === i ? "#fff" : "#94a3b8",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:14, flexShrink:0, transition:"all .2s", fontWeight:400
                  }}>
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>

                {openFaq === i && (
                  <div style={{
                    padding:"0 1.5rem 1rem",
                    color:"#64748b", fontSize:14, lineHeight:1.75,
                    borderTop:"1px solid #f1f5f9"
                  }}>
                    {a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
