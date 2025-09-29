import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  CardBody,
  Container,
  Form,
  FormGroup,
  Input
} from "reactstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const [formData, setFormData] = useState({});
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [expiryTime, setExpiryTime] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const navigate = useNavigate();
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Send OTP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      toast.error("Please enter a valid email");
      return;
    }

    try {
      const res = await axios.post(`${backendUrl}/otp/send`, {
        email: formData.email
      });

      const expiry = res.data.expiryTime;
      setExpiryTime(expiry);
      setShowOtp(true);
      toast.success(`OTP sent! It will expire at ${new Date(expiry).toLocaleTimeString()}`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send OTP");
    }
  };

  // Step 2: Verify OTP and Register
  const handleOtpVerify = async () => {
    try {
      await axios.post(`${backendUrl}/otp/verify`, {
        email: formData.email,
        otp: otp
      });

      toast.success("OTP Verified");

      // Proceed with registration
      await axios.post(`${backendUrl}/users/register`, formData);
      toast.success("Registration successful");

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error(error);
      toast.error("Invalid OTP or registration failed");
    }
  };

  // Countdown timer
  useEffect(() => {
    if (!expiryTime) return;

    const interval = setInterval(() => {
      const now = new Date();
      const expiry = new Date(expiryTime);
      const remaining = Math.max(0, Math.floor((expiry - now) / 1000)); // seconds

      setCountdown(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        toast.warning("OTP has expired. Please request a new one.");
        setShowOtp(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryTime]);

  const nav = () => {
    navigate("/");
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="w-100" style={{ maxWidth: "450px" }}>
        <h4 className="text-center mb-4">Register New Account</h4>
        <Card className="shadow p-4 mb-5 bg-white rounded">
          <CardBody>
            <Form onSubmit={handleSubmit}>
              <FormGroup className="mb-3">
                <label htmlFor="name">Full Name</label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup className="mb-3">
                <label htmlFor="email">Email Address</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup className="mb-3">
                <label htmlFor="password">Password</label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup className="mb-4">
                <label htmlFor="phone">Phone Number</label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              {!showOtp && (
                <Container className="text-center">
                  <Button type="submit" color="success" outline className="me-2">Send OTP</Button>
                  <Button onClick={nav} color="warning" outline>Back</Button>
                </Container>
              )}
            </Form>

            {/* OTP Section */}
            {showOtp && (
              <div className="mt-4">
                <label htmlFor="otp">Enter OTP</label>
                <Input
                  id="otp"
                  name="otp"
                  type="text"
                  placeholder="Enter the OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                />
                <div className="mt-2 text-muted">
                  {countdown !== null && countdown > 0 && (
                    <small>OTP expires in: {Math.floor(countdown / 60)}m {countdown % 60}s</small>
                  )}
                </div>
                <Button color="primary" className="mt-2" onClick={handleOtpVerify}>
                  Verify OTP & Register
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
        <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </Container>
  );
};

export default Register;
