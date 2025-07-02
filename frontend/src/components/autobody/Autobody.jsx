import React,{useEffect} from "react";
import "./autobody.css";

const steps = [
  {
    title: "1. Initial Inspection & Estimate",
    description:
      "The process starts with a thorough inspection of the vehicle's damage. An estimate is created and shared with the customer and insurance company.",
    image: "/images/step1-inspection.jpg",
  },
  {
    title: "2. Disassembly",
    description:
      "Damaged parts are removed to inspect for hidden issues. Additional damage is documented and the estimate may be updated.",
    image: "/images/step2-disassembly.jpg",
  },
  {
    title: "3. Structural Repair",
    description:
      "The vehicle is mounted on a frame machine to restore structural integrity using laser measuring systems for accuracy.",
    image: "/images/step3-structural.jpg",
  },
  {
    title: "4. Body Repair",
    description:
      "Dents are pulled, panels are replaced, and parts are repaired or aligned. Filler may be used for smoothness.",
    image: "/images/step4-bodyrepair.jpg",
  },
  {
    title: "5. Paint Preparation",
    description:
      "Sanding, priming, and masking are done to prepare the surface. A clean environment is essential to prevent dust in the paint.",
    image: "/images/step5-paintprep.jpg",
  },
  {
    title: "6. Painting",
    description:
      "Using a spray booth, the vehicle is painted and clear-coated. This restores the original color and finish.",
    image: "/images/step6-painting.jpg",
  },
  {
    title: "7. Reassembly",
    description:
      "All repaired or replaced parts are reinstalled. Electrical systems and sensors are tested for functionality.",
    image: "/images/step7-reassembly.jpg",
  },
  {
    title: "8. Final Inspection & Cleaning",
    description:
      "A final quality check is done. The vehicle is cleaned, detailed, and returned to the customer looking as good as new.",
    image: "/images/step8-finalcheck.jpg",
  },
];

export default function Autobody() {
      useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
  return (
    <div className="autobody-container">
      <h1 className="autobody-title">Auto Body Repair Process</h1>
      <div className="autobody-steps">
        {steps.map((step, index) => (
          <div className="autobody-step-card" key={index}>
            <img
              src={step.image}
              alt={step.title}
              className="autobody-step-image"
            />
            <div className="autobody-step-text">
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
