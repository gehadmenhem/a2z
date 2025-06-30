import React from "react";
import { Form, Input, Button } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import "./contactus.css";

const { TextArea } = Input;

export default function ContactUs() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form submitted:", values);
    // Add backend POST logic here
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>

      <div className="contact-content">
        {/* AntD Contact Form */}
        <Form
          form={form}
          name="contact-form"
          layout="vertical"
          onFinish={onFinish}
          className="contact-form"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Your full name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Invalid email address" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Phone"
            name="phone"
            rules={[
              {
                pattern: /^[0-9\-()+\s]*$/,
                message: "Phone number can only contain digits and symbols",
              },
            ]}
          >
            <Input placeholder="(123) 456-7890" />
          </Form.Item>

          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: "Please write your message" }]}
          >
            <TextArea rows={5} placeholder="Write your message here..." />
          </Form.Item>
            <Button type="primary" htmlType="submit">
              Send Message
            </Button>
       
        </Form>

        {/* Contact info & map */}
        <aside className="contact-info">
          <div className="info-item">
            <FontAwesomeIcon icon={faPhone} />
            <p>
              <strong>Phone:</strong> (123) 456-7890
            </p>
          </div>
          <div className="info-item">
            <FontAwesomeIcon icon={faEnvelope} />
            <p>
              <strong>Email:</strong> info@a2zautobody.com
            </p>
          </div>
          <div className="info-item">
            <FontAwesomeIcon icon={faMapMarkerAlt} />
            <p>
              <strong>Address:</strong> 123 Main St, YourCity, YourState
            </p>
          </div>

          <img
            src="/images/map.png"
            alt="Map showing location"
            className="map-image"
            style={{ height: 400 }}
          />
        </aside>
      </div>
    </div>
  );
}
