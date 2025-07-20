import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer-container">
      <section className="footer-subscription">
        <p className="footer-subscription-heading">
          One-stop shop for car sales, mechanical repairs, and autobody work. Quality service, honest prices, and fast, reliable results.
        </p>
      </section>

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
