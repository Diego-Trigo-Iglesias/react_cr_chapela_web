import React, { useState } from "react";
import { openMailto } from "../../utils/mailto";
import "./Contact.css";

const Contact = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    openMailto("Mensaje desde el formulario", [`Email: ${email}`, `Mensaje: ${message}`]);
    setSubmitted(true);
    setEmail('');
    setMessage('');
  };

  return (
    <div className="contact-container">
      <img src="/icon.png" alt="Escudo del Club" className="club-logo" />
      <form onSubmit={handleSubmit} className="contact-form">
        <div>
          <label htmlFor="email">Tu correo electrónico:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="message">Tu mensaje:</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button type="submit">Enviar</button>
      </form>
      <div className="phone-links">
        <p>¿Prefieres llamar? Contáctanos:</p>
        <a href="tel:986452976">986 45 29 76</a> - <a href="tel:650457711">650 45 77 11</a>
      </div>
      {submitted && (
        <div className="confirmation-banner" role="status">
          Se ha abierto tu cliente de correo. Envía el mensaje desde ahí para que nos llegue.
        </div>
      )}
    </div>
  );
};

export default Contact;
