import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardBody, Container, Form, FormGroup, Input, } from "reactstrap";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {

    const navigate = useNavigate();
    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    

    const [credentials, setcredentials] = useState({})

    const handleChange = (e) => {
        setcredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        console.log(credentials)
        sendData(credentials);
        e.preventDefault();
    }

    const sendData = async (credentials) => {
        try {
            const response = await axios.post(`${backendUrl}/users/login`, credentials);
            console.log('Backend Response:', response);

            const token = response.data.token;
            const userId = response.data.userId;

            console.log(token);


            localStorage.setItem('token', token);
            localStorage.setItem('userId', JSON.stringify(userId));
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("userName", response.data.name || "User");

            const role = localStorage.getItem("role");
            toast.success(`🎉 Welcome back! Redirecting to ${role === "ADMIN" ? "Admin Dashboard" : "User Dashboard"}...`, {
                position: "top-center",
                autoClose: 2000,
            });

            setTimeout(() => {
                if (role === "ADMIN") {
                    window.location.href = "/admin-dashboard/plots";
                } else {
                    window.location.href = "/userdashboard";
                }
            }, 2000);
        } catch (error) {
            console.error('Login failed:', error);
            toast.error("❌ Invalid credentials! Please check your email and password.", {
                position: "top-center",
                autoClose: 3000,
            });
        }
    }

    const nav = () => {
        navigate('/');
    }

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="w-100" style={{ maxWidth: '400px' }}> {/* Limit width of the container */}
                <h4 className="text-center mb-4">Login Form</h4>
                <Card className="shadow p-3 mb-5 bg-white rounded"> {/* Add shadow and rounded corners */}
                    <CardBody>
                        <Form onSubmit={handleLogin}>
                            <FormGroup className="mb-3"> {/* Add margin-bottom */}
                                <label htmlFor="email">Username</label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    onChange={handleChange}
                                    required
                                />
                            </FormGroup>

                            <FormGroup className="mb-4"> {/* Add more margin-bottom */}
                                <label htmlFor="password">Password</label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    onChange={handleChange}
                                    required
                                />
                            </FormGroup>
                            <Container className="text-center">
                                <Button type="submit" color="success" outline className="me-2">Login</Button> {/* Add margin-right */}
                                <Button onClick={nav} color="warning" outline>Back</Button>
                            </Container>
                        </Form>
                    </CardBody>
                </Card>
            </div>
        </Container>
    );
}
export default Login;