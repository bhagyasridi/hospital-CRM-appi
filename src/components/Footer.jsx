export default function Footer() {
  return (
    <footer style={{
      background: "#0a0f1e",
      color: "#fff",
      borderTop: "1px solid rgba(56,189,248,.2)",
      fontFamily: "DM Sans, Georgia, sans-serif",
    }}>

      <style>{`
        .footer-link {
          color: rgba(255,255,255,.5);
          font-size: 14px;
          display: block;
          margin-bottom: 10px;
          text-decoration: none;
          transition: color .2s;
          cursor: pointer;
        }
        .footer-link:hover { color: #38bdf8; }
        .footer-contact-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 14px;
        }
        .footer-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: rgba(56,189,248,.1);
          border: 1px solid rgba(56,189,248,.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0; margin-top: 1px;
        }
        .footer-contact-label {
          font-size: 11px;
          color: rgba(255,255,255,.35);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .footer-contact-val {
          font-size: 13px;
          color: rgba(255,255,255,.75);
          line-height: 1.5;
        }
        .footer-contact-val a {
          color: #38bdf8;
          text-decoration: none;
        }
        .footer-contact-val a:hover { text-decoration: underline; }
        .map-frame {
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(56,189,248,.2);
          box-shadow: 0 8px 32px rgba(0,0,0,.4);
          flex-shrink: 0;
        }
        .footer-tag {
          display: inline-block;
          background: rgba(56,189,248,.1);
          border: 1px solid rgba(56,189,248,.2);
          color: #38bdf8;
          font-size: 10px;
          padding: 3px 9px;
          border-radius: 999px;
          letter-spacing: .5px;
          margin-right: 6px;
          margin-top: 6px;
        }
        @media (max-width: 900px) {
          .footer-main  { flex-direction: column !important; }
          .footer-cols  { grid-template-columns: 1fr 1fr !important; }
          .map-frame    { width: 100% !important; height: 220px !important; }
          .map-frame iframe { height: 220px !important; }
        }
      `}</style>

      {/* ── top strip: emergency bar ── */}
      <div style={{
        background: "rgba(239,68,68,.1)",
        borderBottom: "1px solid rgba(239,68,68,.2)",
        padding: "10px 2rem",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap", gap: 8
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{
            width:8, height:8, borderRadius:"50%",
            background:"#f87171",
            boxShadow:"0 0 0 0 rgba(248,113,113,.6)",
            display:"inline-block",
            animation:"ping 1.5s ease-in-out infinite"
          }}/>
          <style>{`@keyframes ping{0%,100%{box-shadow:0 0 0 0 rgba(248,113,113,.6)}70%{box-shadow:0 0 0 8px rgba(248,113,113,0)}}`}</style>
          <span style={{ color:"#f87171", fontSize:13, fontWeight:600 }}>
            🚨 24 × 7 Emergency &amp; Trauma Care
          </span>
        </div>
        <a href="tel:+918978999195" style={{
          color:"#fff", fontWeight:700, fontSize:15,
          textDecoration:"none", letterSpacing:.5,
          fontFamily:"monospace"
        }}>
          📞 +91 89789 99195
        </a>
      </div>

      {/* ── main footer body ── */}
      <div className="footer-main" style={{
        display: "flex",
        gap: "2.5rem",
        padding: "3rem 2rem 2rem",
        maxWidth: 1280,
        margin: "0 auto",
        alignItems: "flex-start"
      }}>

        {/* ── LEFT: columns grid ── */}
        <div style={{ flex: "1 1 0", minWidth: 0 }}>
          <div className="footer-cols" style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1.5fr",
            gap: "2rem"
          }}>

            {/* Brand */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"linear-gradient(135deg,#0ea5e9,#38bdf8)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:20, flexShrink:0
                }}>🏥</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:16, fontFamily:"Georgia,serif" }}>
                    Queen's NRI Hospital
                  </div>
                  <div style={{ color:"rgba(255,255,255,.4)", fontSize:11, marginTop:1 }}>
                    Super Speciality · Visakhapatnam
                  </div>
                </div>
              </div>

              <p style={{ color:"rgba(255,255,255,.45)", fontSize:13, lineHeight:1.75, marginBottom:14 }}>
                A 380-bed NABH-accredited referral hospital delivering compassionate,
                world-class healthcare in coastal Andhra Pradesh since 1994.
              </p>

              <div>
                {["NABH Accredited","380 Beds","6 ICUs","Est. 1994"].map(t=>(
                  <span key={t} className="footer-tag">{t}</span>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{
                fontSize:12, letterSpacing:2, textTransform:"uppercase",
                color:"rgba(255,255,255,.3)", marginBottom:18, fontWeight:600
              }}>Quick Links</h4>
              {[
                ["🏠","Home","/"],
                ["ℹ️","About","/about"],
                ["🏥","Departments","/services"],
                ["🩺","Find a Doctor","/doctors"],
                ["📅","Appointments","/appointment"],
                ["📞","Contact","/contact"],
              ].map(([ico,label,href])=>(
                <a key={label} href={href} className="footer-link">
                  <span style={{ marginRight:6 }}>{ico}</span>{label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <h4 style={{
                fontSize:12, letterSpacing:2, textTransform:"uppercase",
                color:"rgba(255,255,255,.3)", marginBottom:18, fontWeight:600
              }}>Contact Us</h4>

              <div className="footer-contact-row">
                <div className="footer-icon">📍</div>
                <div>
                  <div className="footer-contact-label">Address</div>
                  <div className="footer-contact-val">
                    D.No. 50-53-14, Gurudwara Road,<br/>
                    Balayya Sastri Layout, Seethammadara,<br/>
                    Visakhapatnam — 530013, AP
                  </div>
                </div>
              </div>

              <div className="footer-contact-row">
                <div className="footer-icon">📞</div>
                <div>
                  <div className="footer-contact-label">Phone</div>
                  <div className="footer-contact-val">
                    <a href="tel:+918978999195">+91 8919695571</a><br/>
                    
                  </div>
                </div>
              </div>

              <div className="footer-contact-row">
                <div className="footer-icon">✉️</div>
                <div>
                  <div className="footer-contact-label">Email</div>
                  <div className="footer-contact-val">
                    <a href="mailto:enquiries.qnri@gmail.com">info@zigzex.com</a>
                  </div>
                </div>
              </div>

              
            </div>

          </div>
        </div>

        {/* ── RIGHT: Google Map ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:12, flexShrink:0 }}>
          <h4 style={{
            fontSize:12, letterSpacing:2, textTransform:"uppercase",
            color:"rgba(255,255,255,.3)", fontWeight:600, margin:0
          }}>Find Us</h4>

          <div className="map-frame" style={{ width:320 }}>
            <iframe
              title="Queen's NRI Hospital Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.3!2d83.3057!3d17.7384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3943311226a1ed%3A0x2f12873df4d18d45!2sQueen's%20NRI%20Hospital!5e0!3m2!1sen!2sin!4v1"
              width="320"
              height="240"
              style={{ border:"none", display:"block", filter:"invert(90%) hue-rotate(180deg)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <a
            href="https://maps.app.goo.gl/oXWYmSJyg5rgfxDo7"
            target="_blank"
            rel="noreferrer"
            style={{
              display:"flex", alignItems:"center", justifyContent:"center", gap:6,
              background:"rgba(56,189,248,.1)",
              border:"1px solid rgba(56,189,248,.25)",
              color:"#38bdf8", fontSize:12, fontWeight:600,
              padding:"9px 0", borderRadius:8,
              textDecoration:"none", transition:"background .2s",
              letterSpacing:.3
            }}
          >
            🗺️ Open in Google Maps ↗
          </a>
        </div>

      </div>

      {/* ── bottom bar ── */}
      <div style={{
        borderTop:"1px solid rgba(255,255,255,.07)",
        padding:"16px 2rem",
        display:"flex", alignItems:"center",
        justifyContent:"space-between", flexWrap:"wrap", gap:10,
        maxWidth:1280, margin:"0 auto"
      }}>
        <p style={{ color:"rgba(255,255,255,.3)", fontSize:12, margin:0 }}>
          © 2026 Queen's NRI Hospital, Visakhapatnam. All rights reserved.
        </p>
        <p style={{ color:"rgba(255,255,255,.2)", fontSize:12, margin:0 }}>
          NABH Accredited · Swachh Grade A · KAYAKALP Awardee
        </p>
      </div>

    </footer>
  );
}
