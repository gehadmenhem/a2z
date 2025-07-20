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
    <>
      
    <motion.h1
          className="about-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Us
        </motion.h1>
      {/* Full-width Section OUTSIDE the container */}
<motion.section
  className="about-hero"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ staggerChildren: 0.2 }}
>
  <motion.img
    src="/images/chooseusnew.png"
    alt="Car Sales"
    className="cover-image"
    variants={fadeRight}
  
  />
      </motion.section>
      
      <motion.section
  className="about-hero"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ staggerChildren: 0.2 }}
>
  <motion.img
    src="/images/autobodynew.png"
    alt="Car Sales"
    className="cover-image"
    variants={fadeRight}
  
  />
      </motion.section>
      
            
      <motion.section
  className="about-hero"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ staggerChildren: 0.2 }}
>
  <motion.img
    src="/images/tiresnew.png"
    alt="Car Sales"
    className="cover-image"
    variants={fadeRight}
  
  />
</motion.section>

  
       </>
  );
}
