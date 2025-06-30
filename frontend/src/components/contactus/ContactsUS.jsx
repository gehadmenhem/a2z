import React from "react";
import "./contactus.css";

export default function ContactUs() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>

      <div className="contact-content">

        {/* Contact form */}
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your full name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />

          <label htmlFor="phone">Phone</label>
          <input type="tel" id="phone" name="phone" placeholder="(123) 456-7890" />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" placeholder="Write your message here..." required></textarea>

          <button type="submit">Send Message</button>
        </form>

        {/* Contact info & map */}
        <aside className="contact-info">
          <div className="info-item">
            <img src="/images/phone-icon.png" alt="Phone icon" className="icon" />
            <p><strong>Phone:</strong> (123) 456-7890</p>
          </div>
          <div className="info-item">
            <img src="/images/email-icon.png" alt="Email icon" className="icon" />
            <p><strong>Email:</strong> info@a2zautobody.com</p>
          </div>
          <div className="info-item">
            <img src="/images/location-icon.png" alt="Location icon" className="icon" />
            <p><strong>Address:</strong> 123 Main St, YourCity, YourState</p>
          </div>

          {/* Map Image */}
          <img
            src="/images/map-placeholder.jpg"
            alt="Map showing location"
            className="map-image"
          />
        </aside>
      </div>
    </div>
  );
}
