import React,{useEffect} from 'react';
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
  return (
    <div className="about-container">
      <h1 className="about-title">Auto Body Repair Process</h1>
      <div className="divider-red"></div>
     

      {steps.map((step, index) => (
        <>
        <div className="divider-gray"></div>
        <div className="about-section" key={step.number}>
          
          {/* Alternate image/text positions */}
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
             </>
      ))}

      <div className="about-footer">Your vehicle. Restored with precision.</div>
    </div>
  );
};

export default RepairProcess;
