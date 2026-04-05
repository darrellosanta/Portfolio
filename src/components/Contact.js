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
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    // 🔥 IMPORTANT: replace these with your REAL EmailJS values
    const SERVICE_ID = "YOUR_SERVICE_ID";
    const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
    const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      )
      .then((result) => {
        console.log("SUCCESS:", result.text);
        setStatus("Message sent successfully! ✅");
        setFormData({ name: "", email: "", message: "" });
        setSending(false);
      })
      .catch((error) => {
        console.log("EmailJS ERROR:", error);

        // 🔥 REAL ERROR DISPLAY (for debugging)
        setStatus(
          "Failed to send message ❌ (Check EmailJS setup or console)"
        );

        setSending(false);
      });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="title">Contact Me</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Your Name</label>
          </div>

          <div className="input-group">
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Your Email</label>
          </div>

          <div className="input-group">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Your Message</label>
          </div>

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message ✉️"}
          </button>

          {status && <p className="status">{status}</p>}
        </form>

        <style jsx>{`
          .title {
            text-align: center;
            font-size: 2.5rem;
            margin-bottom: 2rem;
            background: linear-gradient(90deg, #38bdf8, #8b5cf6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .form {
            max-width: 600px;
            margin: auto;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            background: rgba(255, 255, 255, 0.05);
            padding: 2rem;
            border-radius: 20px;
            backdrop-filter: blur(12px);
          }

          .input-group {
            position: relative;
          }

          input,
          textarea {
            width: 100%;
            padding: 15px;
            border-radius: 12px;
            border: 1px solid rgba(56, 189, 248, 0.3);
            background: rgba(255, 255, 255, 0.03);
            color: white;
            outline: none;
            transition: 0.3s;
          }

          textarea {
            min-height: 120px;
            resize: none;
          }

          input:focus,
          textarea:focus {
            border: 1px solid #38bdf8;
            box-shadow: 0 0 15px rgba(56, 189, 248, 0.4);
          }

          label {
            position: absolute;
            left: 15px;
            top: 15px;
            color: #94a3b8;
            transition: 0.3s;
            pointer-events: none;
          }

          input:focus + label,
          textarea:focus + label,
          input:not(:placeholder-shown) + label,
          textarea:not(:placeholder-shown) + label {
            top: -10px;
            font-size: 0.75rem;
            color: #38bdf8;
            background: #0f172a;
            padding: 0 6px;
            border-radius: 6px;
          }

          button {
            padding: 15px;
            border-radius: 12px;
            border: none;
            background: linear-gradient(45deg, #38bdf8, #8b5cf6);
            color: white;
            cursor: pointer;
            font-weight: bold;
            transition: 0.3s;
          }

          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(139, 92, 246, 0.5);
          }

          button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .status {
            text-align: center;
            margin-top: 1rem;
            color: #38bdf8;
          }
        `}</style>
      </div>
    </section>
  );
};

export default Contact;