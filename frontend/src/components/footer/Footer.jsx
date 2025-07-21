import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-cta">
     <div className="footer-cta-section">
  <div className="footer-cta-left">
   
    <div className="cta-text">
     <h3>Fast, precise, and affordable auto body repairs you can trust.</h3>
<p>Serving Calgary with expert craftsmanship and dependable service.</p>

    </div>
  </div>
  <div className="footer-cta-right">
  <Link to="/contactus" className="cta-button">Get A Quote</Link>
</div>
      </div>
    </div>
      <section className="social-media">
        <div className="cover-image-wrapper">
          <img src="/images/mapfooter.png" alt="Map" className="cover-image" />
        </div>
        <small className="website-rights">
          © 2025 a2z auto repair. All Rights Reserved.
        </small>
      </section>
    </div>
  );
}

export default Footer;
