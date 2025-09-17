import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Select,
  DatePicker,
  InputNumber,
  Upload,
  Modal,
  message,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./ContactForm.css";

const { TextArea } = Input;
const { Option } = Select;

const ContactForm = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const navigate = useNavigate();

  // Handle submit
  const handleSubmit = (values) => {
    console.log("Form submitted:", values);
    message.success("✅ Form submitted successfully!");
    setIsModalVisible(true); // show thank you modal
  };

  // Handle Exit
  const handleExit = () => {
    setIsModalVisible(false);
    navigate("/home"); // redirect to Home page
  };

  // Handle DOB -> Auto age
  const handleDobChange = (_, dateString) => {
    if (dateString) {
      const dob = new Date(dateString);
      const ageDifMs = Date.now() - dob.getTime();
      const ageDate = new Date(ageDifMs);
      const age = Math.abs(ageDate.getUTCFullYear() - 1970);
      form.setFieldsValue({ age });
    } else {
      form.setFieldsValue({ age: null });
    }
  };

  return (
    <div className="form-page">
      <Card
        title={<div className="form-title">📋 Contact / Registration Form</div>}
        className="contact-card"
        bordered={false}
      >
        <Form
          form={form}
          layout="vertical"
          className="contact-form"
          onFinish={handleSubmit}
        >
          {/* Full Name */}
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

          {/* Email */}
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: "email", message: "Enter valid email" }]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          {/* Phone */}
          <Form.Item
            label="Phone Number"
            name="phone"
            rules={[
              { required: true, message: "Enter phone number" },
              { pattern: /^[0-9]{10}$/, message: "Phone must be 10 digits" },
            ]}
          >
            <Input placeholder="Enter your phone number" maxLength={10} />
          </Form.Item>

          {/* DOB + Age */}
          <Form.Item
            label="Date of Birth"
            name="dob"
            rules={[{ required: true, message: "Please select DOB" }]}
          >
            <DatePicker onChange={handleDobChange} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item label="Age" name="age">
            <InputNumber disabled style={{ width: "100%" }} />
          </Form.Item>

          {/* Country */}
          <Form.Item
            label="Country"
            name="country"
            rules={[{ required: true, message: "Select your country" }]}
          >
            <Select placeholder="Select your country">
              <Option value="india">India</Option>
              <Option value="usa">United States</Option>
              <Option value="uk">United Kingdom</Option>
              <Option value="australia">Australia</Option>
              <Option value="canada">Canada</Option>
            </Select>
          </Form.Item>

          {/* Skills */}
          <Form.Item
            label="Skills"
            name="skills"
            rules={[{ required: true, message: "Select at least one skill" }]}
          >
            <Select mode="tags" placeholder="Add or select skills">
              <Option value="react">React</Option>
              <Option value="node">Node.js</Option>
              <Option value="python">Python</Option>
              <Option value="java">Java</Option>
              <Option value="design">UI/UX Design</Option>
            </Select>
          </Form.Item>

          {/* Profile Picture */}
          <Form.Item
            label="Profile Picture"
            name="upload"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          >
            <Upload action="/upload.do" listType="picture-card">
              <button
                style={{
                  border: 0,
                  background: "none",
                  cursor: "pointer",
                }}
                type="button"
              >
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </button>
            </Upload>
          </Form.Item>

          {/* Resume Upload */}
          <Form.Item
            label="Resume"
            name="resume"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: "Please upload your resume" }]}
          >
            <Upload beforeUpload={() => false} accept=".pdf,.doc,.docx">
              <Button icon={<UploadOutlined />}>Click to Upload Resume</Button>
            </Upload>
          </Form.Item>

          {/* Message */}
          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: "Please enter a message" }]}
          >
            <TextArea rows={4} placeholder="Enter your message" showCount maxLength={500} />
          </Form.Item>

          {/* Buttons */}
          <div className="contact-buttons">
            <Button type="default" onClick={() => form.resetFields()}>
              Reset
            </Button>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </div>
        </Form>
      </Card>

      {/* ✅ Thank You Modal */}
      <Modal
        title="🎉 Thank You!"
        open={isModalVisible}
        onOk={handleExit}
        onCancel={handleExit}
        okText="Exit"
        cancelButtonProps={{ style: { display: "none" } }}
      >
        <p>Your form has been submitted successfully.</p>
      </Modal>
    </div>
  );
};

export default ContactForm;
