// import { Form, Link } from "react-router-dom";
// https://www.bing.com/videos/riverview/relatedvideo?&q=ant+desin+form&&mid=96F489C67859E74A365396F489C67859E74A3653&&FORM=VRDGAR

// https://ant.design/components/form
import React, { useState,useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import "primeicons/primeicons.css";
// const { MinusCircleOutlined, PlusOutlined } = icons;
import { Input, Form, Button, DatePicker, Select,notification, Result, message } from "antd";
import "./newform.css";
import dayjs from "dayjs";
import ImageUploader from "../UploadImages/ImageUploader";
import api from "../../api/apiCalls"
function RegistrationForm() {
  const navigate=useNavigate()
  const [currentStep, setCurrentStep] = useState(0);

  const [caroverview] = Form.useForm();
  const [carperformance] = Form.useForm();
  const [carinfo] = Form.useForm();
  const [carimagesadditionalinfo] = Form.useForm();
  const [formData, setformData] = useState({});
 const [imageFiles, setImageFiles] = useState([]);
 const [loading, setLoading] = useState(false);
   useEffect(() => {
  window.scrollTo(0, 0);
}, []);
 const handleNavigateToInventory=()=>{
  navigate("/inventory")
 }
  const handleNext = () => {
    if (currentStep < 3) {
      if (currentStep === 0) {
        caroverview
          .validateFields()
          .then((values) => {
            console.log(values);
            setformData((prev) => ({
              ...prev,
              ...values,
            }));
            setCurrentStep(currentStep + 1); // ✅ Only advance if valid
          })
          .catch((errorInfo) => {
            notification.success({
  message: 'Info',
  description:  'please start enter data to proceed',
  duration: 5,
      });
            console.log("Validation failed:", errorInfo);
          });
      } else if (currentStep === 1) {
        carperformance
          .validateFields()
          .then((values) => {
            console.log(values);
            setformData((prev) => ({
              ...prev,
              ...values,
            }));
            setCurrentStep(currentStep + 1); // ✅ Only advance if valid
          })
          .catch((errorInfo) => { notification.success({
  message: 'Info',
  description:  'please start enter data to proceed',
  duration: 5,
      });
            console.log("Validation failed:", errorInfo);
          });
      } else if (currentStep === 2) {
        carinfo
          .validateFields()
          .then((values) => {
            console.log(values);
            setformData((prev) => ({
              ...prev,
              ...values,
            }));
            setCurrentStep(currentStep + 1); // ✅ Only advance if valid
          })
          .catch((errorInfo) => {
            console.log("Validation failed:", errorInfo);
          });
      } else {
        setCurrentStep(currentStep + 1); // No validation for other steps
      }
    }
  };

  const handleSubmit=async()=>{
    setLoading(true)
    const formDataPictures = new FormData();
 
    if (formData?.year) {
  formData.year = dayjs(formData.year).format("YYYY");
}
    Object.entries(formData).forEach(([key, val]) => {
    
         if (val !== undefined && val !== null && val !== '') {
    formDataPictures.append(key, val);
  }
      });
       imageFiles.forEach((file) => {
        formDataPictures.append("files", file.originFileObj);
      });
     
    try {
     const registerResult=await api.register(formDataPictures)
   if(registerResult){
     notification.success({
  message: 'Success',
  description:  registerResult,
  duration: 5,
      });
        setLoading(false)
     setformData({})// Move to the previous step
      caroverview.resetFields();
      carperformance.resetFields();
      carinfo.resetFields();
      carimagesadditionalinfo.resetFields();
        setImageFiles([])
      setCurrentStep(currentStep+1)
    
    
   }
   else{
    notification.error({
  message: 'Error',
  description:  "unknown error check with the administrator",
  duration: 5, // display for 5 seconds
});
   }
     
    } catch (error) {
       setLoading(false)
      console.log(error?.message)
  notification.error({
  message: 'Error',
  description:  error?.message || "unknown error check with the administrator",
  duration: 5, // display for 5 seconds
});
    
    }
  
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1); // Move to the previous step
    }
  };
  const handleAddingCar = () => {
   
      setCurrentStep(0);
   
  
  };
  return (
    <div className="multi-step-form">
      <ul id="progressbar">
        <li className={currentStep >= 0 ? "active" : ""}>Car Overview</li>
        <li className={currentStep >= 1 ? "active" : ""}>Car Performance</li>
        <li className={currentStep >= 2 ? "active" : ""}>Additional Info</li>
        <li className={currentStep >= 3 ? "active" : ""}>Additional Info</li>
        <li className={currentStep >= 4 ? "active" : ""}>Additional Info</li>
      </ul>

      {/* Step 1 */}
      {currentStep === 0 && (
        <fieldset>
          <h2 className="fs-title">Car Overview</h2>
          <h3 className="fs-subtitle">Car Information</h3>
          <Form layout="vertical" form={caroverview}>
            <Form.Item
              name="vin_number"
              rules={[
                {
                  required: true,
                  message: "Please enter your Car Vin Number",
                },
              ]}
            >
              <Input
                placeholder="vin number ex:hjd63hfkfhf66373hdhf7"
                value={formData?.vin_number || ""}
              />
            </Form.Item>
             <Form.Item
              name="price"
              rules={[
                { required: true, message: "Please enter your Car price" },
              ]}
            >
              <Input
                placeholder="price ex:100000"
                type="number"
                min="0"
                value={formData?.price || 0}
              />
            </Form.Item>
          
            <Form.Item
              name="make"
              rules={[
                { required: true, message: "Please enter your car make" },
              ]}
            >
              <Input placeholder="make ex:Jeep" value={formData?.make || ""} />
            </Form.Item>
            <Form.Item
              name="model"
              rules={[
                { required: true, message: "Please enter your car model" },
              ]}
            >
              <Input placeholder="model ex:Grand cherokee" />
            </Form.Item>
            <Form.Item name="trim">
              <Input placeholder="trim ex:Overland" />
            </Form.Item>

            <Form.Item
              name="mileage"
              rules={[
                { required: true, message: "Please enter your Car mileage" },
              ]}
            >
              <Input
                placeholder="mileage ex:100000"
                type="number"
                min="0"
                value={formData?.mileage || 0}
              />
            </Form.Item>

            <Form.Item
              name="year"
              rules={[
                { required: true, message: "Please enter your year of make" },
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
                value={formData?.year ? dayjs(formData.year, "YYYY") : null}
              />
            </Form.Item>

            <Button onClick={handleNext} type="primary">Next</Button>
          </Form>
        </fieldset>
      )}

      {/* Step 2 */}
      {currentStep === 1 && (
        <fieldset >
          <h2 className="fs-title">Car Performance</h2>
          <h3 className="fs-subtitle">Engine-Transmission</h3>
          <Form
            layout="vertical"
            form={carperformance}
            initialValues={{
              transmission: formData?.transmission || "Automatic", // ✅ default selected option
            }}
          >
            <Form.Item
              name="engine"
              rules={[
                { required: true, message: "Please confirm your car engine" },
              ]}
            >
              <Input
                placeholder="engine ex:292 hp 4.6L V8"
                value={formData?.engine || ""}
              />
            </Form.Item>
            <Form.Item name="horse_power">
              <Input
                placeholder="horse power ex:292hp"
                value={formData?.horse_power || ""}
              />
            </Form.Item>
            <Form.Item name="drivetrain">
              <Input
                placeholder="drivetrain ex: four wheel drive"
                value={formData?.drivetrain || ""}
              />
            </Form.Item>

            <Form.Item
              name="transmission"
              rules={[
                {
                  required: true,
                  message: "Please select your car transmission",
                },
              ]}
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

            <Form.Item name="fuel_consumption">
              <Input
                placeholder="fuelconsumption ex:100L/km"
                value={formData?.fuel_consumption || ""}
              />
            </Form.Item>

            <Form.Item name="fuel_type">
              <Input
                placeholder="fueltype ex:Gazoline"
                value={formData?.fuel_type || ""}
              />
            </Form.Item>
            <Form.Item name="fuel_tank_size">
              <Input placeholder="fuel tank size ex:85L" />
            </Form.Item>
           <div className="button-row">
        <Button onClick={handlePrevious}>Previous</Button>
        <Button type="primary" onClick={handleNext}>Next</Button>
      </div>
          </Form>
        </fieldset>
      )}

      {/* Step 3 */}
{currentStep === 2 && (
  <fieldset >
    <h2 className="fs-title">Additional Info</h2>
    <h3 className="fs-subtitle">Car condition</h3>

    <Form layout="vertical" form={carinfo} >
        <Form.Item name="stock_number">
              <Input placeholder="stocknumber ex:hgh4g4h3" />
            </Form.Item>
      <Form.Item name="condition">
        <Input
          placeholder="Condition e.g. new, used"
          value={formData?.condition || ""}
        />
      </Form.Item>

      <Form.Item name="exterior_color">
        <Input
          placeholder="Exterior color e.g. red"
          value={formData?.exterior_color || ""}
        />
      </Form.Item>

      <Form.Item name="interior_color">
        <Input
          placeholder="Interior color e.g. black"
          value={formData?.interior_color || ""}
        />
      </Form.Item>

      <Form.Item name="body_type">
        <Input
          placeholder="Body type e.g. truck"
          value={formData?.body_type || ""}
        />
      </Form.Item>

      <Form.Item name="description">
        <Input.TextArea
          placeholder="Description"
          value={formData?.description || ""}
        />
      </Form.Item>

      {/* Buttons aligned left and right */}
      <div className="button-row">
        <Button onClick={handlePrevious}>Previous</Button>
        <Button type="primary" onClick={handleNext}>Next</Button>
      </div>
    </Form>
  </fieldset>
)}
      {/* Step 4 */}
      {currentStep === 3 && (
        <fieldset>
          <h2 className="fs-title">Additional Info</h2>
          <h3 className="fs-subtitle">Car details</h3>

          <Form layout="vertical" form={carimagesadditionalinfo} onFinish={handleSubmit}>
            <Form.Item label="Upload Images">
              <ImageUploader fileList={imageFiles} setFileList={setImageFiles} />
            </Form.Item>
<div className="button-row">
            <Button onClick={handlePrevious}>Previous</Button>

            <Button type="primary" htmlType="submit"  loading={loading}>
              Submit
            </Button>
            </div>
          </Form>
        </fieldset>
      )}
        {currentStep === 4 && (
        <fieldset>
          <h2 className="fs-title">Successfully added the car </h2>
          <h3 className="fs-subtitle">thanks for using our systemc</h3>
          <h1>click here for adding new car</h1>
           <Button onClick={handleAddingCar}>Add new Car</Button>
           <Button onClick={handleNavigateToInventory}>Navigate to Inventory</Button>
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
