import React, { useEffect } from 'react';
import './tiresandwheel.css';

const steps = [
  {
    number: 1,
    title: 'Arrival & Initial Inspection',
    description: 'The technician greets the customer and begins with a visual inspection of all four tires, carefully checking for signs of wear, cracks, bulges, or uneven tread patterns that may indicate alignment or suspension issues. Special attention is given to the all-season tires, ensuring they have adequate tread depth to handle a range of weather conditions, including rain and light snow. The sidewalls are inspected for dry rot or damage from previous use. If the tires are being switched from winter to all-season, the technician also confirms that the tires are appropriate for the current and upcoming driving conditions.',
    image: '/images/allseasontires.png',
  },

  {
    number: 2,
    title: 'Tire Replacement or Rotation',
    description: 'The car is safely lifted using a hydraulic lift, and the wheels are removed to assess tire and rim condition.Old or damaged tires are replaced with new ones, or rotated to balance tread wear across all wheels.Lug nuts are torqued to spec and all tires are inflated to the proper pressure.',
    image: '/images/rotation.png',
  },
  {
    number: 3,
    title: 'tire pressure check',
    description: 'Each wheel is mounted on a computerized balancing machine to ensure it spins evenly at high speeds, preventing steering wheel vibrations, uneven tire wear, and suspension strain. The technician checks for any imbalances caused by uneven weight distribution and applies precision weights to correct them. After balancing, the tire pressure for each wheel is measured and adjusted to the manufacturer’s recommended PSI. Proper inflation not only improves fuel efficiency but also ensures optimal grip, ride comfort, and tire longevity. Both balancing and pressure checks are essential steps to maintain safety and performance after installing or rotating all-season tires.',
    image: '/images/pressure.png',
  },
  {
    number: 4,
    title: 'Wheel Alignment Adjustment',
    description: 'A computerized alignment system is used to compare the vehicle’s current wheel angles to the manufacturer’s specifications. If misalignment is detected, technicians make precise adjustments to the camber (tilt of the wheels), caster (steering pivot angle), and toe (direction the tires point inward or outward). Misaligned wheels can cause uneven tire wear, poor fuel economy, and steering difficulties. Proper alignment ensures that all four tires work in harmony, allowing the vehicle to drive straight without pulling to one side. It also maximizes tire lifespan and improves safety, especially during high-speed or wet-weather driving. After adjustments, a post-alignment report is generated to confirm that all angles are back within recommended tolerances for all-season performance.',
    image: '/images/wheelalignment.png',
  },
  {
    number: 5,
    title: 'Test Drive & Customer Handoff',
    description: 'A brief but thorough test drive is performed to ensure the vehicle handles smoothly and that there are no vibrations, pulling, or unusual noises — all signs of proper tire installation, balancing, and alignment. The technician checks braking response, steering feel, and overall ride quality. Once satisfied, the vehicle is returned to the customer clean and road-ready. At handoff, the customer receives a detailed summary of all services performed, including tire pressure settings, alignment results, and any recommendations for future maintenance. Tire care tips are also provided, such as how to monitor tread wear, check inflation regularly, and when to consider rotating or replacing tires. This final step ensures confidence and peace of mind for safe seasonal driving.',
    image: '/images/testdrivetires.png',
  },
];

const TireAlignmentProcess = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-container">
      <h1 className="about-title">Tire Change & Wheel Alignment Process</h1>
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

      <div className="about-footer">Precision alignment. Confident driving. Every time.</div>
    </div>
  );
};

export default TireAlignmentProcess;
