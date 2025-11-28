import React from "react";

const Contact = () => {
  return (
    <section className="section">
      <h2>Contact</h2>

      <p>Email: chiragrane.03@gmail.com</p>
      <p>LinkedIn: linkedin.com/in/chirag-rane</p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
