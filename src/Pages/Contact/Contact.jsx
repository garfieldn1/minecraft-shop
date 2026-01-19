import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Message sent! ✅");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Error sending message ❌");
      }
    } catch (err) {
      setStatus("Error sending message ❌");
    }
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Me</h1>

      <p className="contact-text">
        Have an idea, feedback, or just want to say hello? Feel free to contact me.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit" className="contact-btn">
          Send Message
        </button>
        <p className="status">{status}</p>
      </form>

      <div className="contact-socials">
        <p>Or find me here:</p>
        <span>📧 umarxonk981@gmail.com</span>
        <span>💬 Telegram: @Garfield981</span>
      </div>
    </div>
  );
};

export default Contact;
