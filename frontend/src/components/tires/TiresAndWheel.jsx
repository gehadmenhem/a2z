import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './tiresandwheel.css';

const steps = [
  {
    number: 1,
    title: 'Arrival & Initial Inspection',
    description: 'The technician greets the customer and begins with a visual inspection of all four tires, carefully checking for signs of wear, cracks, bulges, or uneven tread patterns that may indicate alignment or suspension issues...',
    image: '/images/allseasontires.png',
  },
  {
    number: 2,
    title: 'Tire Replacement or Rotation',
    description: 'The car is safely lifted using a hydraulic lift, and the wheels are removed to assess tire and rim condition...',
    image: '/images/rotation.png',
  },
  {
    number: 3,
    title: 'Tire Pressure Check',
    description: 'Each wheel is mounted on a computerized balancing machine to ensure it spins evenly at high speeds...',
    image: '/images/pressure.png',
  },
  {
    number: 4,
    title: 'Wheel Alignment Adjustment',
    description: 'A computerized alignment system is used to compare the vehicle’s current wheel angles to the manufacturer’s specifications...',
    image: '/images/wheelalignment.png',
  },
  {
    number: 5,
    title: 'Test Drive & Customer Handoff',
    description: 'A brief but thorough test drive is performed to ensure the vehicle handles smoothly and that there are no vibrations...',
    image: '/images/testdrivetires.png',
  },
];

const TireAlignmentProcess = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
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
        Tire Change & Wheel Alignment Process
      </motion.h1>

      <motion.div
        className="divider-red"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="divider-gray"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6 }}
      />

      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <motion.div
            className="about-section"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }}
          >
            {index % 2 === 0 ? (
              <>
                <motion.img
                  src={step.image}
                  alt={step.title}
                  className="animated-image"
                  variants={fadeLeft}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div variants={fadeRight}>
                  <h2>{step.number}. {step.title}</h2>
                  <p>{step.description}</p>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div variants={fadeLeft}>
                  <h2>{step.number}. {step.title}</h2>
                  <p>{step.description}</p>
                </motion.div>
                <motion.img
                  src={step.image}
                  alt={step.title}
                  className="animated-image"
                  variants={fadeRight}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
              </>
            )}
          </motion.div>

          <motion.div
            className="divider-gray"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
          />
        </React.Fragment>
      ))}

      <motion.div
        className="about-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Precision alignment. Confident driving. Every time.
      </motion.div>
    </div>
  );
};

export default TireAlignmentProcess;
