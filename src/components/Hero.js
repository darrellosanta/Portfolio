// import React from "react";

const Hero = () => (
  <section
    id="home"
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg, #0f172a 0%, #111827 35%, #1e1b4b 70%, #312e81 100%)",
      color: "white",
      display: "flex",
      alignItems: "center",
      padding: "100px 20px",
    }}
  >
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        gap: "4rem",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ flex: 1, minWidth: "300px" }}>
        <p
          style={{
            color: "#38bdf8",
            fontSize: "1rem",
            letterSpacing: "2px",
            marginBottom: "1rem",
            textTransform: "uppercase",
          }}
        >
          Welcome to my portfolio
        </p>

        <h1
          style={{
            fontSize: "4rem",
            marginBottom: "1rem",
            lineHeight: "1.1",
          }}
        >
          Hi, I'm{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #38bdf8, #a855f7, #22d3ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Darrel E.
          </span>
        </h1>

        <h3
          style={{
            fontSize: "1.8rem",
            marginBottom: "1.5rem",
            color: "#cbd5e1",
          }}
        >
          Full Stack Developer
        </h3>

        <p
          style={{
            fontSize: "1.15rem",
            marginBottom: "2.5rem",
            opacity: 0.9,
            color: "#94a3b8",
            maxWidth: "600px",
            lineHeight: "1.8",
          }}
        >
          I build clean, responsive, and modern web experiences with a focus on
          design, performance, and user experience.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="#projects"
            style={{
              padding: "14px 28px",
              borderRadius: "12px",
              background: "linear-gradient(90deg, #38bdf8, #8b5cf6)",
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              boxShadow: "0 10px 25px rgba(56,189,248,0.3)",
              transition: "0.3s ease",
            }}
          >
            View My Work
          </a>

          <a
            href="#contact"
            style={{
              padding: "14px 28px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.05)",
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              backdropFilter: "blur(10px)",
            }}
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ flex: 1, minWidth: "300px", textAlign: "center" }}>
        <div
          style={{
            width: "320px",
            height: "320px",
            margin: "0 auto",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at top left, #38bdf8, #8b5cf6, #0f172a)",
            boxShadow:
              "0 0 60px rgba(56,189,248,0.35), 0 0 100px rgba(139,92,246,0.25)",
            border: "4px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "5rem",
            color: "white",
            fontWeight: "bold",
          }}
        >
          D
        </div>
      </div>
    </div>
  </section>
);

export default Hero;