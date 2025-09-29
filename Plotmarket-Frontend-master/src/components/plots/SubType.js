import axios from "axios";
import React, { useEffect, useState } from "react";
import {
    Button,
    Card,
    CardBody,
    Container,
    Form,
    FormGroup,
    Input,
    Label,
} from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';

const SubType = () => {
    const [subType, setSubType] = useState({});
    const [plotTypes, setPlotTypes] = useState([]);
    const [subTypesList, setSubTypesList] = useState([]);
    const navigate = useNavigate();
     const backendUrl = process.env.REACT_APP_BACKEND_URL;

    useEffect(() => {
        fetchPlotTypes();
    }, []);

    const fetchPlotTypes = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get(`${backendUrl}/plottypes`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setPlotTypes(response.data);
        } catch (error) {
            toast.error("Failed to load plot types");
        }
    };

    const fetchSubTypesByPlotTypeId = async (plotTypeId) => {
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get(
                `${backendUrl}/subtypes/plot-type/${plotTypeId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setSubTypesList(response.data);
        } catch (error) {
            toast.error("Failed to load subtypes");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSubType({ ...subType, [name]: value });

        if (name === "plotTypeId") {
            fetchSubTypesByPlotTypeId(value);
        }
    };

    const handleSubtype = async (e) => {
        e.preventDefault();
        await sendData(subType);
        if (subType.plotTypeId) {
            fetchSubTypesByPlotTypeId(subType.plotTypeId);
        }
    };

    const sendData = async (subType) => {
        try {
            const token = localStorage.getItem("token");
            await axios.post(
                `${backendUrl}/subtypes`,
                subType,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );
            toast.success("Subtype added successfully");
        } catch (error) {
            toast.error("Error while adding subtype");
        }
    };

    const deleteSubType = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`${backendUrl}/subtypes/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            toast.warning("Subtype deleted");
            if (subType.plotTypeId) {
                fetchSubTypesByPlotTypeId(subType.plotTypeId);
            }
        } catch (error) {
            toast.error("Failed to delete subtype");
        }
    };

    return (
        <div>
            <h4 className="text-center mt-4">Add SubType</h4>
            <Card className="shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
                <CardBody>
                    <Form onSubmit={handleSubtype}>
                        <FormGroup>
                            <Label>SubType Name</Label>
                            <Input
                                name="name"
                                placeholder="Enter subtype name"
                                onChange={handleChange}
                            />
                        </FormGroup>
                        <FormGroup>
                            <Label>Select Plot Type</Label>
                            <Input
                                type="select"
                                name="plotTypeId"
                                onChange={handleChange}
                            >
                                <option value="">-- Select Plot Type --</option>
                                {plotTypes.map((pt) => (
                                    <option key={pt.id} value={pt.id}>
                                        {pt.name}
                                    </option>
                                ))}
                            </Input>
                        </FormGroup>
                        <div className="d-flex justify-content-between">
                            <Button type="submit" color="success" outline>
                                Add
                            </Button>
                            <Button
                                color="secondary"
                                outline
                                onClick={() => navigate("/admin-dashboard/plots")}
                            >
                                Back
                            </Button>
                        </div>
                    </Form>
                </CardBody>
            </Card>

            <h5 className="text-center my-4">Available Subtypes</h5>
            <Container style={{ maxWidth: "600px" }}>
                {subTypesList.length > 0 ? (
                    subTypesList.map((st) => (
                        <Card
                            key={st.id}
                            className="mb-2 px-3 py-2 d-flex flex-row justify-content-between align-items-center"
                        >
                            <div>
                                <strong>{st.name}</strong>
                                {st.plotTypeName && (
                                    <span className="text-muted ms-2">({st.plotTypeName})</span>
                                )}
                            </div>
                            <Button
                                color="danger"
                                size="sm"
                                onClick={() => deleteSubType(st.id)}
                            >
                                Delete
                            </Button>
                        </Card>
                    ))
                ) : (
                    <p className="text-center text-muted">No subtypes found.</p>
                )}
            </Container>

            <ToastContainer position="top-center" autoClose={3000} />
        </div>
    );
};

export default SubType;
