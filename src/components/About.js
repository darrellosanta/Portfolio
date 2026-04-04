import React from "react";

const About = () => (
  <section id="about" className="about">
    <div className="container">
      <div
        style={{
          textAlign: "center",
          marginBottom: "4rem",
        }}
      >
        <p
          style={{
            color: "#38bdf8",
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "0.8rem",
            fontSize: "0.95rem",
          }}
        >
          Get to know me
        </p>

        <h2
          style={{
            fontSize: "2.8rem",
            fontWeight: "700",
            color: "white",
          }}
        >
          About Me
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        {/* LEFT SIDE */}
        <div>
          <h3
            style={{
              fontSize: "2rem",
              marginBottom: "1rem",
              color: "#e2e8f0",
            }}
          >
            Full Stack Developer
          </h3>

          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.9",
              color: "#94a3b8",
              marginBottom: "1.5rem",
            }}
          >
            I’m passionate about building modern, responsive, and visually
            engaging web applications. I enjoy turning creative ideas into
            functional digital experiences that are clean, fast, and user-friendly.
          </p>

          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: "1.9",
              color: "#94a3b8",
              marginBottom: "2rem",
            }}
          >
            I focus on front-end and full stack development while continuously
            improving my design sense, coding skills, and problem-solving
            abilities.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            {["React.js", "Node.js", "JavaScript", "HTML", "CSS", "PHP"].map(
              (skill, index) => (
                <span
                  key={index}
                  style={{
                    padding: "12px 18px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.06)",
                    color: "#38bdf8",
                    border: "1px solid rgba(56,189,248,0.18)",
                    backdropFilter: "blur(10px)",
                    fontWeight: "600",
                    boxShadow: "0 8px 20px rgba(56,189,248,0.08)",
                  }}
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "320px",
              height: "320px",
              margin: "0 auto",
              borderRadius: "28px",
              background:
                "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(139,92,246,0.18))",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(18px)",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.25), 0 0 40px rgba(56,189,248,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "5rem",
              fontWeight: "bold",
              color: "#38bdf8",
            }}
          >
            D
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
            text-align: center;
          }

          .about h2 {
            font-size: 2.2rem !important;
          }

          .about h3 {
            font-size: 1.7rem !important;
          }

          .about p {
            font-size: 1rem !important;
          }
        }
      `}</style>
    </div>
  </section>
);

export default About;