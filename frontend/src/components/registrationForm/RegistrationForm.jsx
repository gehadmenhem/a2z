// import { Form, Link } from "react-router-dom";
// https://www.bing.com/videos/riverview/relatedvideo?&q=ant+desin+form&&mid=96F489C67859E74A365396F489C67859E74A3653&&FORM=VRDGAR

// https://ant.design/components/form
import React, { useState } from "react";
import "primeicons/primeicons.css";
// const { MinusCircleOutlined, PlusOutlined } = icons;
import { Input, Form, Button, DatePicker, Select, Space } from "antd";
import "./newform.css";
function RegistrationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [disableAllergy, setDisableAllergy] = useState(false);

  function handleDisabbleAllergy() {
    setDisableAllergy((prevDisableAllergy) => {
      const newState = !prevDisableAllergy;
      return newState;
    });
    console.log(disableAllergy);
  }
  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1); // Move to the next step
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1); // Move to the previous step
    }
  };
  return (
    <div className="multi-step-form">
      <ul id="progressbar">
        <li className={currentStep >= 0 ? "active" : ""}>Car Overview</li>
        <li className={currentStep >= 1 ? "active" : ""}>Car Performance</li>
        <li className={currentStep >= 2 ? "active" : ""}>Additional Info</li>
        <li className={currentStep >= 3 ? "active" : ""}>Additional Info</li>
      </ul>

      {/* Step 1 */}
      {currentStep === 0 && (
        <fieldset>
          <h2 className="fs-title">Car Overview</h2>
          <h3 className="fs-subtitle">Car Information</h3>
          <Form layout="vertical">
              <Form.Item name="vin_number"  rules={[
                {
                  required: true,
                  message: "Please enter your Car condition",
                },
              ]}>
              <Input placeholder="vin number ex:hjd63hfkfhf66373hdhf7" />
            </Form.Item>
              <Form.Item name="stocknumber">
              <Input placeholder="stocknumber ex:hgh4g4h3" />
            </Form.Item>
            <Form.Item
              name="make"
              rules={[{ required: true, message: "Please enter your car make" }]}
            >
              <Input placeholder="make ex:Jeep" />
            </Form.Item>
            <Form.Item
              name="model"
              rules={[{ required: true, message: "Please enter your car model" }]}
            >
              <Input placeholder="model ex:Grand cherokee" />
               </Form.Item>
           <Form.Item
              name="trim"
              rules={[
                {
                  required: true,
                  message: "Please enter your Car trim",
                },
              ]}
            >
              <Input placeholder="trim ex:Overland" />
            </Form.Item>
          
            <Form.Item
              name="mileage"
              rules={[{ required: true, message: "Please enter your Car mileage" }]}
            >
              <Input placeholder="mileage ex:100000" />
            </Form.Item>
           

             <Form.Item
              name="yom"
              rules={[
                { required: true, message: "Please enter your date of birth" },
              ]}
            >
              <DatePicker
                style={{
                  width: "100%",
                  height: "50px",
                  border: "2px solid #ccc",
                }}
                picker="year"
                placeholder="Date of Make"
              />
            </Form.Item>

            <Button onClick={handleNext}>Next</Button>
          </Form>
        </fieldset>
      )}

      {/* Step 2 */}
      {currentStep === 1 && (
        <fieldset>
          <h2 className="fs-title">Car Performance</h2>
          <h3 className="fs-subtitle">Engine-Transmission</h3>
          <Form layout="vertical">
              <Form.Item
              name="engine"
              rules={[
                { required: true, message: "Please confirm your car engine" },
              ]}
            >
              <Input
                placeholder="engine ex:292 hp 4.6L V8"
             
              />
            </Form.Item>
              <Form.Item name="horsepower">
              <Input placeholder="horse power ex:292hp" />
            </Form.Item>
                  <Form.Item
              name="drivetrain"
              rules={[
                { required: true, message: "Please enter your Car drivetrain" },
              ]}
            >
              <Input placeholder="drivetrain ex: four wheel drive" />
            </Form.Item>
           
            <Form.Item
              name="transmission"
              rules={[{ required: true, message: "Please select your car transmission" }]}
            >
              <Select
                placeholder="transmission"
                style={{
                  width: "100%",
                  height: "50px",
                  border: "2px solid #ccc",
                }}
              >
                <Select.Option value="Automatic">Automatic</Select.Option>
                <Select.Option value="Manual">Manual</Select.Option>
                <Select.Option value="Other">Other</Select.Option>
              </Select>
            </Form.Item>
          

            <Form.Item
              name="fuelconsumption"
              rules={[{ required: true, message: "Please enter your car fuel consumption" }]}
            >
              <Input placeholder="fuelconsumption ex:100L/km" />
            </Form.Item>
        
            <Form.Item
              name="fueltype"
              rules={[
                { required: true, message: "Please enter Car fuled type" },
              ]}
            >
              <Input placeholder="fueltype ex:Gazoline" />
            </Form.Item>
            <Form.Item name="fuel_tank_size">
              <Input placeholder="fuel tank size ex:85L"  />
            </Form.Item>
            <Button onClick={handlePrevious}>Previous</Button>
            <Button onClick={handleNext}>Next</Button>
          </Form>
        </fieldset>
      )}

      {/* Step 3 */}
      {currentStep === 2 && (
        <fieldset>
          <h2 className="fs-title">Additional Info</h2>
          <h3 className="fs-subtitle">Car condition</h3>
          <Form layout="vertical">
            <Form.Item name="condition"  rules={[
                {
                  required: true,
                  message: "Please enter your Car condition",
                },
              ]}>
              <Input placeholder="condition ex:new,used,used active" />
            </Form.Item>
       
          
           
               <Form.Item
              name="exteriorcolor"
             
            >
              <Input placeholder="exteriorcolor ex:red" />
            </Form.Item>
                <Form.Item
              name="interiorcolor"
              rules={[
                { required: true, message: "Please enter your Car interior color" },
              ]}
            >
              <Input
                placeholder="interiorcolor ex:black"
              
              />
            </Form.Item>
               <Form.Item
              name="bodytype"
              rules={[
                { required: true, message: "Please enter your Car interior color" },
              ]}
            >
              <Input
                placeholder="bodytype ex:truck"
              
              />
            </Form.Item>
            <Form.Item name="description">
              <Input.TextArea placeholder="Description"  rules={[
                { required: true, message: "Please enter Car" },
              ]}/>
            </Form.Item>
            <Button onClick={handlePrevious}>Previous</Button>
            <Button onClick={handleNext}>Next</Button>
          </Form>
        </fieldset>
      )}
      {/* Step 4 */}
      {currentStep === 3 && (
        <fieldset>
          <h2 className="fs-title">Additional Info</h2>
          <h3 className="fs-subtitle">Child details</h3>
          <Form layout="vertical">
      
            <Button onClick={handlePrevious}>Previous</Button>
            <Button
              type="primary"
              onClick={() => console.log("Form submitted")} // Add submission logic
            >
              Submit
            </Button>
          </Form>
        </fieldset>
      )}
    </div>
  );
}

//  return (
//     <>
//       <div className="login-box">
//         <Form layout="vertical" method="post">
//           <Form.Item
//             name="firstName"
//             label="First Name"
//             rules={[{ required: true, message: "Please enter your name" }]}
//           >
//             <Input placeholder="Type your name" />
//           </Form.Item>
//           <Form.Item
//             name="lastName"
//             label="Last Name"
//             rules={[{ required: true, message: "Please enter your name" }]}
//           >
//             <Input placeholder="Type your name" />
//           </Form.Item>
//           <Form.Item
//             name="parentName"
//             label="Parent Name"
//             rules={[{ required: true, message: "Please enter your name" }]}
//           >
//             <Input placeholder="Type your name" />
//           </Form.Item>
//           <Form.Item
//             name="address"
//             label="Address"
//             rules={[{ required: true, message: "Please enter your name" }]}
//           >
//             <Input placeholder="Type your name" />
//           </Form.Item>
//           <Form.Item
//             name="email"
//             label="Email"
//             rules={[
//               { required: true, message: "Please enter your email" },
//               { type: "email", message: "Invalid email format" },
//             ]}
//           >
//             <Input placeholder="Type your email" />
//           </Form.Item>

//           <Form.Item
//             name="password"
//             label="Password"
//             rules={[{ required: true, message: "Please enter your password" }]}
//           >
//             <Input.Password placeholder="Type your password" />
//           </Form.Item>

//           <Form.Item
//             name="confirmPassword"
//             label="Confirm Password"
//             rules={[
//               { required: true, message: "Please confirm your password" },
//             ]}
//           >
//             <Input.Password placeholder="Confirm your password" />
//           </Form.Item>

//           <Form.Item
//             name="gender"
//             label="Gender"
//             rules={[{ required: true, message: "Please select your gender" }]}
//           >
//             <Select placeholder="Pick your gender">
//               <Option value="male">Male</Option>
//               <Option value="female">Female</Option>
//               <Option value="other">other</Option>
//             </Select>
//           </Form.Item>

//           <Form.Item
//             name="dob"
//             label="Date of Birth"
//             rules={[
//               { required: true, message: "Please enter your date of birth" },
//             ]}
//           >
//             <DatePicker
//               style={{ width: "100%" }}
//               picker="date"
//               placeholder="Date of Birth"
//             />
//           </Form.Item>

//           <Form.Item>
//             <Checkbox>Agree to our terms</Checkbox>
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit">
//               Register
//             </Button>
//           </Form.Item>
//         </Form>
//       </div>
//     </>
//   );

//   <fieldset>
//           <h2 className="fs-title">Personal Details</h2>
//           <h3 className="fs-subtitle">We will never sell your information</h3>
//           <Form layout="vertical">
//             <Form.Item name="fname">
//               <Input placeholder="First Name" />
//             </Form.Item>
//             <Form.Item name="lname">
//               <Input placeholder="Last Name" />
//             </Form.Item>
//             <Form.Item name="phone">
//               <Input placeholder="Phone" />
//             </Form.Item>
//             <Form.Item name="address">
//               <Input.TextArea placeholder="Address" />
//             </Form.Item>
//             <Button onClick={handlePrevious}>Previous</Button>
//             <Button
//               type="primary"
//               onClick={() => console.log("Form submitted")} // Add submission logic
//             >
//               Submit
//             </Button>
//           </Form>
//         </fieldset>
export default RegistrationForm;
