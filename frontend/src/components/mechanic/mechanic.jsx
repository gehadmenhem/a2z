import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './mechanic.css';

const steps = [
  {
    number: 1,
    title: 'Vehicle Drop-Off & Initial Assessment',
    description: 'The mechanic begins with a discussion about the issues and performs a visual inspection to identify any obvious problems.',
    image: '/images/initial.jfif',
  },
  {
    number: 2,
    title: 'Diagnostic Testing',
    description: 'Advanced diagnostic tools are used to scan the vehicle’s systems and identify engine, transmission, or electronic faults.',
    image: '/images/diagnost.jfif',
  },
  {
    number: 3,
    title: 'Estimate & Customer Approval',
    description: 'After diagnostics, an estimate is prepared. Repairs begin only after the customer gives approval for the service.',
    image: '/images/approval.jfif',
  },
  {
    number: 4,
    title: 'Mechanical Repairs',
    description: 'The mechanic performs necessary repairs such as replacing worn-out parts, fixing leaks, or resolving engine performance issues.',
    image: '/images/mechanic.jfif',
  },
  {
    number: 5,
    title: 'Fluid Changes & Maintenance',
    description: 'Essential fluids like oil, coolant, brake, and transmission fluids are checked and replaced as needed.',
    image: '/images/fluide.jfif',
  },
  {
    number: 6,
    title: 'Brake & Suspension Checks',
    description: 'Brakes, shocks, and suspension systems are tested and repaired to ensure the vehicle’s safety and comfort.',
    image: '/images/brake.jfif',
  },
  {
    number: 7,
    title: 'Final Inspection & Test Drive',
    description: 'A complete systems check is done, followed by a test drive to confirm that all issues have been resolved.',
    image: '/images/final_inspection.jfif',
  },
  {
    number: 8,
    title: 'Vehicle Pickup',
    description: 'The vehicle is returned clean and ready, with a summary of the services performed and any recommendations for future maintenance.',
    image: '/images/pickup.jfif',
  },
];

const MechanicRepairProcess = () => {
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
        Mechanic Repair Process
      </motion.h1>

      <motion.div className="divider-red" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />
      <motion.div className="divider-gray" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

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

          <motion.div className="divider-gray" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />
        </React.Fragment>
      ))}

      <motion.div
        className="about-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Reliable repairs. Honest service. Every time.
      </motion.div>
    </div>
  );
};

export default MechanicRepairProcess;
