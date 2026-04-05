import React from "react";
import Tilt from "react-parallax-tilt"; 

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
            Darrel E. Losanta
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
          Aside from web development, I also have hands-on experience in mobile device
          repair and hardware servicing. I work on smartphone issues such as LCD
          replacement, battery replacement, back glass repair, camera replacement,
          charging port repair, and general troubleshooting.
        </p>

        {/* BUTTONS */}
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

          <a
            href="/LOSANTADarrelResume.pdf"
            download="LOSANTADarrelResume.pdf"
            style={{
              padding: "14px 28px",
              borderRadius: "12px",
              background: "linear-gradient(90deg, #facc15, #f97316)",
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
              boxShadow: "0 10px 25px rgba(250,204,21,0.3)",
              transition: "0.3s ease",
            }}
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={{ flex: 1, minWidth: "300px", textAlign: "center" }}>
        <Tilt
          tiltMaxAngleX={20}
          tiltMaxAngleY={20}
          perspective={1000}
          scale={1.05}
          transitionSpeed={400}
          gyroscope={true}
          style={{
            width: "340px",
            height: "430px",
            margin: "0 auto",
            borderRadius: "28px", // rectangle card
            overflow: "hidden",
           
            backdropFilter: "blur(12px)",
          }}
        >
          <img
            src="/darrel.png"s
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "",
            }}
          />
        </Tilt>
      </div>
    </div>
  </section>
);

export default Hero;