import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    emailjs
      .send(
        "YOUR_SERVICE_ID", // <- ilalagay mo mamaya
        "YOUR_TEMPLATE_ID", // <- ilalagay mo mamaya
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "losantadarrel@gmail.com",
        },
        "YOUR_PUBLIC_KEY" // <- ilalagay mo mamaya
      )
      .then(() => {
        setStatus("Message sent successfully! ✅");
        setFormData({ name: "", email: "", message: "" });
        setSending(false);
      })
      .catch(() => {
        setStatus("Failed to send message. ❌ Please try again.");
        setSending(false);
      });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p
            style={{
              color: "#38bdf8",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "0.8rem",
              fontSize: "0.95rem",
            }}
          >
            Reach Out
          </p>
          <h2
            style={{
              fontSize: "2.8rem",
              fontWeight: "700",
              color: "white",
            }}
          >
            Contact Me
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          {/* LEFT SIDE */}
          <div>
            <h3
              style={{
                fontSize: "1.8rem",
                marginBottom: "2rem",
                color: "#e0e0e0",
              }}
            >
              Contact Info
            </h3>

            <div style={{ marginBottom: "1.5rem", color: "#94a3b8" }}>
              <strong>Email:</strong> losantadarrel@gmail.com
            </div>

            <div style={{ color: "#94a3b8" }}>
              <strong>Phone:</strong> +63 9087631219
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              background: "rgba(255,255,255,0.05)",
              padding: "2rem",
              borderRadius: "20px",
              border: "1px solid rgba(56,189,248,0.2)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
            }}
          >
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "1px solid rgba(56,189,248,0.4)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                outline: "none",
              }}
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "1px solid rgba(56,189,248,0.4)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                outline: "none",
              }}
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "1px solid rgba(56,189,248,0.4)",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                outline: "none",
                resize: "vertical",
                minHeight: "140px",
              }}
            />

            <button
              type="submit"
              className="btn"
              disabled={sending}
              style={{
                width: "100%",
                marginTop: "1rem",
                background: "linear-gradient(45deg, #38bdf8, #8b5cf6)",
                color: "white",
                fontWeight: "600",
                padding: "15px 0",
                borderRadius: "12px",
                cursor: sending ? "not-allowed" : "pointer",
                opacity: sending ? 0.7 : 1,
                boxShadow: "0 8px 25px rgba(56,189,248,0.3)",
              }}
            >
              {sending ? "Sending..." : "Send Message ✉️"}
            </button>

            {status && (
              <p
                style={{
                  marginTop: "1rem",
                  color: "#38bdf8",
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {status}
              </p>
            )}
          </form>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .contact .container > div:nth-child(2) {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Contact;