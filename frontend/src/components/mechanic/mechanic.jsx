import React, { useEffect } from 'react';
import './mechanic.css';

const steps = [
  {
    number: 1,
    title: 'Vehicle Drop-Off & Initial Assessment',
    description: 'The mechanic begins with a discussion about the issues and performs a visual inspection to identify any obvious problems.',
    image: '/images/mechanic-step1.jpg',
  },
  {
    number: 2,
    title: 'Diagnostic Testing',
    description: 'Advanced diagnostic tools are used to scan the vehicle’s systems and identify engine, transmission, or electronic faults.',
    image: '/images/mechanic-step2.jpg',
  },
  {
    number: 3,
    title: 'Estimate & Customer Approval',
    description: 'After diagnostics, an estimate is prepared. Repairs begin only after the customer gives approval for the service.',
    image: '/images/mechanic-step3.jpg',
  },
  {
    number: 4,
    title: 'Mechanical Repairs',
    description: 'The mechanic performs necessary repairs such as replacing worn-out parts, fixing leaks, or resolving engine performance issues.',
    image: '/images/mechanic-step4.jpg',
  },
  {
    number: 5,
    title: 'Fluid Changes & Maintenance',
    description: 'Essential fluids like oil, coolant, brake, and transmission fluids are checked and replaced as needed.',
    image: '/images/mechanic-step5.jpg',
  },
  {
    number: 6,
    title: 'Brake & Suspension Checks',
    description: 'Brakes, shocks, and suspension systems are tested and repaired to ensure the vehicle’s safety and comfort.',
    image: '/images/mechanic-step6.jpg',
  },
  {
    number: 7,
    title: 'Final Inspection & Test Drive',
    description: 'A complete systems check is done, followed by a test drive to confirm that all issues have been resolved.',
    image: '/images/mechanic-step7.jpg',
  },
  {
    number: 8,
    title: 'Vehicle Pickup',
    description: 'The vehicle is returned clean and ready, with a summary of the services performed and any recommendations for future maintenance.',
    image: '/images/mechanic-step8.jpg',
  },
];

const MechanicRepairProcess = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-container">
      <h1 className="about-title">Mechanic Repair Process</h1>
      <div className="divider-red"></div>
      <div className="divider-gray"></div>

      {steps.map((step, index) => (
        <div className="about-section" key={step.number}>
          {index % 2 === 0 ? (
            <>
              <img src={step.image} alt={step.title} />
              <div>
                <h2>{step.number}. {step.title}</h2>
                <p>{step.description}</p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2>{step.number}. {step.title}</h2>
                <p>{step.description}</p>
              </div>
              <img src={step.image} alt={step.title} />
            </>
          )}
        </div>
      ))}

      <div className="about-footer">Reliable repairs. Honest service. Every time.</div>
    </div>
  );
};

export default MechanicRepairProcess;
