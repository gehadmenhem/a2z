import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./aboutus.css";

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="about-container">
      {/* Scroll Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      <motion.h1
        className="about-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Us
      </motion.h1>

      {/* Divider 1 */}
      <motion.div className="divider-red" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

      {/* Section 1 */}
      <motion.section
        className="about-section"
        aria-labelledby="automotive-care"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.div variants={fadeLeft}>
          <h2 id="automotive-care">Complete Automotive Care</h2>
          <p>
            Welcome to <span className="highlight">A2Z AutoBody & Sales</span>,
            your trusted one-stop shop for car sales, mechanical repairs, and
            autobody services. Whether you're buying a vehicle, fixing an
            engine, or restoring after a collision, we’re here to help—with
            honesty, precision, and care.
          </p>
        </motion.div>
        <motion.img
          src="/images/contactus_sales.png"
          alt="Car Sales"
          className="animated-image"
          variants={fadeRight}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
      </motion.section>

      {/* Divider 2 */}
      <motion.div className="divider-gray" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

      {/* Section 2 */}
      <motion.section
        className="about-section"
        aria-labelledby="mechanic-repair"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.img
          src="/images/contactus_mechanic.jfif"
          alt="Mechanic Service"
          className="animated-image"
          variants={fadeLeft}
          whileHover={{ scale: 1.05 }}
        />
        <motion.div variants={fadeRight}>
          <h2 id="mechanic-repair">Expert Repairs You Can Trust</h2>
          <p>
            Our certified technicians use the latest tools and diagnostics to
            keep your vehicle running smoothly. From oil changes to engine work,
            we handle it all. We stand by our work and treat every car like it’s
            our own.
          </p>
        </motion.div>
      </motion.section>

      {/* Divider 3 */}
      <motion.div className="divider-red" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

      {/* Section 3 */}
      <motion.section
        className="about-section"
        aria-labelledby="autobody-services"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.div variants={fadeLeft}>
          <h2 id="autobody-services">Collision & Auto Body Services</h2>
          <p>
            Accidents happen—but we’ll make your vehicle look like new again.
            Our autobody specialists provide top-tier paint jobs, dent removal,
            and structural restoration with a commitment to quality and detail.
          </p>
        </motion.div>
        <motion.img
          src="/images/contact_us_auto.jfif"
          alt="Autobody Repair"
          className="animated-image"
          variants={fadeRight}
          whileHover={{ scale: 1.05 }}
        />
      </motion.section>

      {/* Divider 4 */}
      <motion.div className="divider-gray" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

      {/* Tires Section */}
      <motion.section
        className="about-section"
        aria-labelledby="tires-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.img
          src="/images/contactus_tires.png"
          alt="Tires Service"
          className="animated-image"
          variants={fadeLeft}
          whileHover={{ scale: 1.05 }}
        />
        <motion.div variants={fadeRight}>
          <h2 id="tires-section">About Our Tires</h2>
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
        </motion.div>
      </motion.section>

      {/* Footer Text */}
      <motion.div
        className="about-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>
          Experience the A2Z difference — where quality meets care, from start
          to finish.
        </p>
      </motion.div>
    </div>
  );
}
