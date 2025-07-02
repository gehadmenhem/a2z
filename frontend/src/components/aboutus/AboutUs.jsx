import React, { useEffect} from "react";
import "./aboutus.css";

export default function AboutUs() {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>

      {/* Divider 1 */}
      <div className="divider-red"></div>

      {/* Section 1 */}
      <section className="about-section" aria-labelledby="automotive-care">
        <div>
          <h2 id="automotive-care">Complete Automotive Care</h2>
          <p>
            Welcome to <span className="highlight">A2Z AutoBody & Sales</span>,
            your trusted one-stop shop for car sales, mechanical repairs, and
            autobody services. Whether you're buying a vehicle, fixing an
            engine, or restoring after a collision, we’re here to help—with
            honesty, precision, and care.
          </p>
        </div>
        <img src="/images/contactus_sales.png" alt="Car Sales" />
      </section>

      {/* Divider 2 */}
      <div className="divider-gray"></div>

      {/* Section 2 */}
      <section className="about-section" aria-labelledby="mechanic-repair">
        <img src="/images/contactus_mechanic.jfif" alt="Mechanic Service" />
        <div>
          <h2 id="mechanic-repair">Expert Repairs You Can Trust</h2>
          <p>
            Our certified technicians use the latest tools and diagnostics to
            keep your vehicle running smoothly. From oil changes to engine work,
            we handle it all. We stand by our work and treat every car like it’s
            our own.
          </p>
        </div>
      </section>

      {/* Divider 3 */}
      <div className="divider-red"></div>

      {/* Section 3 */}
      <section className="about-section" aria-labelledby="autobody-services">
        <div>
          <h2 id="autobody-services">Collision & Auto Body Services</h2>
          <p>
            Accidents happen—but we’ll make your vehicle look like new again.
            Our autobody specialists provide top-tier paint jobs, dent removal,
            and structural restoration with a commitment to quality and detail.
          </p>
        </div>
        <img src="/images/contact_us_auto.JFIF" alt="Autobody Repair" />
      </section>
      <div className="divider-gray"></div>
      <section className="about-section" aria-labelledby="mechanic-repair">
        <img src="/images/contactus_tires.png" alt="Mechanic Service" />
        <div>
          <h2 id="mechanic-repair">About Our Tires</h2>
          <p>
            At A2Z AutoBody & Sales, we understand that tires are crucial for
            your vehicle’s safety and performance. We offer a wide selection of
            high-quality tires from trusted brands, suited for all seasons and
            driving conditions. Our expert technicians provide professional tire
            installation, balancing, and wheel alignment to ensure smooth
            handling, better fuel efficiency, and longer tire life. Whether you
            need new tires or maintenance, we deliver dependable service with
            your safety in mind.
          </p>
        </div>
      </section>

      {/* Footer Text */}
      <div className="about-footer">
        <p>
          Experience the A2Z difference — where quality meets care, from start
          to finish.
        </p>
      </div>
    </div>
  );
}
