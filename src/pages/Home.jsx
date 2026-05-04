import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const stats = [
    ["380+", "Beds"],
    ["100+", "Specialists"],
    ["30+",  "Years"],
    ["6",    "ICUs"],
  ];

  const depts = [
    ["❤️",  "Cardiology"],
    ["🧠",  "Neurology"],
    ["🔬",  "Oncology"],
    ["🫀",  "Neurosurgery"],
    ["🩻",  "Nephrology"],
    ["🚨",  "Emergency"],
    ["🍼",  "Gynaecology"],
    ["👶",  "Paediatrics"],
    ["🫁",  "Gastroenterology"],
    ["🧬",  "Urology"],
    ["🦴",  "Orthopedics"],
    ["🏃",  "Physiotherapy"],
  ];

  const hospitalImages = [
    "https://www.queensnrihospital.com/image_site/slider/3.jpg",
    "https://www.queensnrihospital.com/images/banners/nribanner1.jpeg",
    "https://www.queensnrihospital.com/images/banners/nribanner2.jpeg",
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "DM Sans, Georgia, sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes gridPulse { 0%,100%{opacity:.5} 50%{opacity:1} }
        @keyframes floatUp   { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:none} }
        @keyframes slideImg  { 0%,100%{opacity:0;transform:scale(1.04)} 10%,90%{opacity:1;transform:scale(1)} }
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 0 0 rgba(0,119,182,.08),0 8px 40px rgba(0,119,182,.10)} 50%{box-shadow:0 0 0 6px rgba(0,119,182,.04),0 8px 60px rgba(0,119,182,.18)} }
        @keyframes badgePing { 0%,100%{box-shadow:0 0 0 0 rgba(0,180,216,.6)} 70%{box-shadow:0 0 0 8px rgba(0,180,216,0)} }

        .hp-card:hover {
          border-color: #0077b6 !important;
          transform: translateY(-2px);
          background: #eff6ff !important;
          box-shadow: 0 4px 16px rgba(0,119,182,.10);
        }
        .hp-stat:not(:last-child) {
          border-right: 1px solid #e2e8f0;
        }
        .img-slide { animation: slideImg 9s ease-in-out infinite; }
        .img-slide:nth-child(2) { animation-delay: 3s; }
        .img-slide:nth-child(3) { animation-delay: 6s; }
        .photo-frame { animation: glowPulse 4s ease-in-out infinite; }
        .dot-ping { animation: badgePing 1.5s ease-in-out infinite; }
        .btn-primary:hover { background: #005f99 !important; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,119,182,.25) !important; }
        .btn-outline:hover  { background: #eff6ff !important; border-color: #0077b6 !important; }

        @media (max-width:768px) {
          .hero-grid { flex-direction:column !important; }
          .hero-right { display:none !important; }
          .stats-row  { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>

      {/* ── subtle dot grid background ── */}
      <div style={{
        position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        
        backgroundSize:"32px 32px",
        opacity: 0.5,
      }}/>

      {/* ── soft blue glow orb ── */}
      <div style={{
        position:"fixed", top:"10%", right:"5%", width:500, height:500,
        zIndex:0, pointerEvents:"none", borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,180,216,.07) 0%, transparent 70%)"
      }}/>
      <div style={{
        position:"fixed", bottom:"10%", left:"0%", width:400, height:400,
        zIndex:0, pointerEvents:"none", borderRadius:"50%",
        background:"radial-gradient(circle, rgba(0,119,182,.05) 0%, transparent 70%)"
      }}/>

      {/* ════════════════ HERO ════════════════ */}
      <div style={{
        position:"relative", zIndex:1,
        maxWidth:1280, margin:"0 auto",
        padding:"5rem 2rem 4rem",
      }}>

        {/* hero two-column layout */}
        <div className="hero-grid" style={{ display:"flex", alignItems:"center", gap:"4rem" }}>

          {/* ── LEFT column ── */}
          <div style={{ flex:"1 1 520px", minWidth:0 }}>

            {/* NABH badge */}
            <div style={{
              display:"inline-flex", alignItems:"center", gap:8,
              background:"#eff6ff",
              border:"1px solid #bfdbfe", borderRadius:20,
              padding:"5px 14px", marginBottom:"1.8rem",
              animation:"floatUp .6s ease both"
            }}>
              <span className="dot-ping" style={{
                width:7, height:7, borderRadius:"50%",
                background:"#0077b6", boxShadow:"0 0 8px rgba(0,119,182,.5)",
                display:"inline-block"
              }}/>
              <span style={{
                color:"#0077b6", fontSize:11,
                letterSpacing:2, textTransform:"uppercase", fontFamily:"monospace", fontWeight:600
              }}>
                NABH Accredited · Est. 1994 · Visakhapatnam
              </span>
            </div>

            {/* heading */}
            <h1 style={{
              fontFamily:"'Playfair Display', Georgia, serif",
              fontSize:"clamp(2.2rem,5vw,4rem)",
              color:"#0a1628", fontWeight:900,
              lineHeight:1.12, marginBottom:"1.2rem",
              animation:"floatUp .7s .1s ease both", opacity:0,
              animationFillMode:"forwards"
            }}>
              Where Science<br/>
              <span style={{ color:"#0077b6" }}>Meets Healing.</span>
            </h1>

            {/* sub */}
            <p style={{
              color:"#64748b", fontSize:16,
              maxWidth:500, lineHeight:1.85, marginBottom:"2rem",
              animation:"floatUp .7s .2s ease both", opacity:0,
              animationFillMode:"forwards"
            }}>
              Queen's NRI Hospital — Visakhapatnam's premier <strong style={{color:"#334155"}}>380-bed</strong> super-speciality referral hospital.
              100+ internationally acclaimed doctors, 6 specialised ICUs, and compassionate care since 1994.
            </p>

            {/* CTA buttons */}
            <div style={{
              display:"flex", gap:12, flexWrap:"wrap",
              animation:"floatUp .7s .3s ease both", opacity:0,
              animationFillMode:"forwards"
            }}>
              <button className="btn-primary"
                onClick={() => navigate("/appointment")}
                style={{
                  background:"#0077b6", color:"#fff",
                  border:"none", padding:"13px 28px", borderRadius:8,
                  fontWeight:700, fontSize:14, cursor:"pointer",
                  transition:"all .2s", letterSpacing:.5,
                  boxShadow:"0 4px 14px rgba(0,119,182,.2)"
                }}>
                📅 BOOK APPOINTMENT →
              </button>
              <button className="btn-outline"
                onClick={() => navigate("/services")}
                style={{
                  background:"#fff", color:"#0077b6",
                  border:"1px solid #bfdbfe", padding:"13px 28px",
                  borderRadius:8, cursor:"pointer", fontSize:14,
                  transition:"all .2s", fontWeight:600
                }}>
                Our Services
              </button>
              <a href="tel:+918978999195" style={{
                display:"inline-flex", alignItems:"center", gap:6,
                background:"#fff5f5", color:"#dc2626",
                border:"1px solid #fecaca", padding:"13px 20px",
                borderRadius:8, fontSize:14, textDecoration:"none",
                fontWeight:600, transition:"all .2s"
              }}>
                🚨 Emergency
              </a>
            </div>

            {/* stats bar */}
            <div className="stats-row" style={{
              display:"grid", gridTemplateColumns:"repeat(4,1fr)",
              marginTop:"3rem",
              border:"1px solid #e2e8f0", borderRadius:12,
              overflow:"hidden", background:"#fff",
              boxShadow:"0 2px 12px rgba(0,0,0,.06)",
              animation:"floatUp .7s .4s ease both", opacity:0,
              animationFillMode:"forwards"
            }}>
              {stats.map(([v,l],i)=>(
                <div key={i} className="hp-stat" style={{ padding:"1.4rem 1rem", textAlign:"center" }}>
                  <div style={{ fontSize:"1.9rem", fontWeight:800, color:"#0077b6",
                    fontFamily:"'Playfair Display',serif" }}>{v}</div>
                  <div style={{ fontSize:11, color:"#94a3b8", marginTop:3,
                    textTransform:"uppercase", letterSpacing:1 }}>{l}</div>
                </div>
              ))}
            </div>

            {/* departments */}
            <div style={{ marginTop:"2.8rem" }}>
              <div style={{
                color:"#94a3b8", marginBottom:"1rem",
                fontSize:11, letterSpacing:2, fontFamily:"monospace",
                textTransform:"uppercase", fontWeight:600
              }}>// DEPARTMENTS</div>
              <div style={{
                display:"grid",
                gridTemplateColumns:"repeat(auto-fill,minmax(175px,1fr))",
                gap:8
              }}>
                {depts.map(([ico,dep])=>(
                  <div key={dep} className="hp-card"
                    onClick={() => navigate("/services")}
                    style={{
                      border:"1px solid #e2e8f0",
                      borderRadius:10, padding:"10px 14px",
                      cursor:"pointer", display:"flex", alignItems:"center",
                      gap:10, transition:"all .2s",
                      background:"#fff",
                      boxShadow:"0 1px 4px rgba(0,0,0,.04)"
                    }}>
                    <span style={{ fontSize:18 }}>{ico}</span>
                    <span style={{ color:"#334155", fontSize:13, fontWeight:500 }}>{dep}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>{/* end LEFT */}

          {/* ── RIGHT column — hospital photo ── */}
          <div className="hero-right" style={{ flex:"0 0 430px", position:"relative" }}>

            {/* photo frame */}
            <div className="photo-frame" style={{
              borderRadius:20, overflow:"hidden", position:"relative",
              border:"1px solid #e2e8f0",
              aspectRatio:"4/5", background:"#f1f5f9"
            }}>
              {hospitalImages.map((src, i) => (
                <img key={i} className="img-slide" src={src} alt="Queen's NRI Hospital"
                  style={{
                    position: i===0 ? "relative" : "absolute",
                    inset:0, width:"100%", height:"100%",
                    objectFit:"cover", objectPosition:"center",
                    animationDelay:`${i*3}s`,
                    ...(i!==0 ? {position:"absolute"} : {})
                  }}
                  onError={e => { e.target.style.display="none"; }}
                />
              ))}

              {/* gradient overlay at bottom */}
              <div style={{
                position:"absolute", bottom:0, left:0, right:0, height:"45%",
                background:"linear-gradient(to top, rgba(248,250,252,.97) 0%, transparent 100%)",
                zIndex:2
              }}/>

              {/* info card over photo */}
              <div style={{
                position:"absolute", bottom:24, left:20, right:20, zIndex:3,
                background:"rgba(255,255,255,.92)",
                backdropFilter:"blur(12px)",
                border:"1px solid #e2e8f0",
                borderRadius:14, padding:"18px 20px",
                boxShadow:"0 4px 24px rgba(0,0,0,.08)"
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                  <div style={{
                    width:36, height:36, borderRadius:8,
                    background:"linear-gradient(135deg,#0077b6,#00b4d8)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:18, flexShrink:0
                  }}>🏥</div>
                  <div>
                    <div style={{ color:"#0a1628", fontWeight:700, fontSize:14,
                      fontFamily:"'Playfair Display',serif" }}>
                      Queen's NRI Hospital
                    </div>
                    <div style={{ color:"#94a3b8", fontSize:11, marginTop:1 }}>
                      Seethammadara, Visakhapatnam — 530013
                    </div>
                  </div>
                </div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {["NABH Accredited","24×7 Emergency","380 Beds"].map(tag=>(
                    <span key={tag} style={{
                      background:"#eff6ff",
                      border:"1px solid #bfdbfe",
                      color:"#0077b6", fontSize:10, padding:"3px 9px",
                      borderRadius:999, letterSpacing:.5
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* floating contact card — top right */}
            <div style={{
              position:"absolute", top:-16, right:-16,
              background:"#fff",
              backdropFilter:"blur(12px)",
              border:"1px solid #e2e8f0",
              borderRadius:12, padding:"12px 16px",
              display:"flex", alignItems:"center", gap:10,
              boxShadow:"0 8px 32px rgba(0,0,0,.10)"
            }}>
              <div style={{
                width:32, height:32, borderRadius:8,
                background:"#fff5f5",
                border:"1px solid #fecaca",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:16
              }}>📞</div>
              <div>
                <div style={{ color:"#94a3b8", fontSize:10, marginBottom:1 }}>Emergency Hotline</div>
                <a href="tel:+918978999195" style={{
                  color:"#0077b6", fontWeight:700, fontSize:13,
                  textDecoration:"none", fontFamily:"monospace"
                }}>+91 89789 99195</a>
              </div>
            </div>

            {/* floating rating card — bottom left */}
            <div style={{
              position:"absolute", bottom:200, left:-20,
              background:"#fff",
              border:"1px solid #e2e8f0",
              borderRadius:12, padding:"12px 16px",
              boxShadow:"0 8px 32px rgba(0,0,0,.10)"
            }}>
              <div style={{ color:"#f59e0b", fontSize:14, marginBottom:3 }}>★★★★☆</div>
              <div style={{ color:"#0a1628", fontWeight:700, fontSize:13 }}>4.2 / 5</div>
              <div style={{ color:"#94a3b8", fontSize:10 }}>2,469+ Reviews</div>
            </div>

          </div>{/* end RIGHT */}

        </div>{/* end hero-grid */}
      </div>

    </div>
  );
}
