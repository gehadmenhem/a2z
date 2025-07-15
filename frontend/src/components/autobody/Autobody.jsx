import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './autobody.css';

const steps = [
  {
    number: 1,
    title: 'Initial Inspection & Estimate',
    description: "The process starts with a thorough inspection of the vehicle's damage. An estimate is created and shared with the customer and insurance company.",
    image: '/images/initial_inspection.png',
  },
  {
    number: 2,
    title: 'Disassembly',
    description: 'Damaged parts are removed to inspect for hidden issues. Additional damage is documented and the estimate may be updated.',
    image: '/images/disassembly.jfif',
  },
  {
    number: 3,
    title: 'Structural Repair',
    description: 'The vehicle is mounted on a frame machine to restore structural integrity using laser measuring systems for accuracy.',
    image: '/images/structure_repair.jfif',
  },
  {
    number: 4,
    title: 'Body Repair',
    description: 'Dents are pulled, panels are replaced, and parts are repaired or aligned. Filler may be used for smoothness.',
    image: '/images/body_repair.jfif',
  },
  {
    number: 5,
    title: 'Paint Preparation',
    description: 'Sanding, priming, and masking are done to prepare the surface. A clean environment is essential to prevent dust in the paint.',
    image: '/images/paint_preperation.jfif',
  },
  {
    number: 6,
    title: 'Painting',
    description: 'Using a spray booth, the vehicle is painted and clear-coated. This restores the original color and finish.',
    image: '/images/painting.jfif',
  },
  {
    number: 7,
    title: 'Reassembly',
    description: 'All repaired or replaced parts are reinstalled. Electrical systems and sensors are tested for functionality.',
    image: '/images/reassembly.jfif',
  },
  {
    number: 8,
    title: 'Final Inspection & Cleaning',
    description: 'A final quality check is done. The vehicle is cleaned, detailed, and returned to the customer looking as good as new.',
    image: '/images/cleaning.jfif',
  },
];

const RepairProcess = () => {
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
        Auto Body Repair Process
      </motion.h1>

      <motion.div className="divider-red" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <motion.div className="divider-gray" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 0.6 }} />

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
        </React.Fragment>
      ))}

      <motion.div
        className="about-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Your vehicle. Restored with precision.
      </motion.div>
    </div>
  );
};

export default RepairProcess;
