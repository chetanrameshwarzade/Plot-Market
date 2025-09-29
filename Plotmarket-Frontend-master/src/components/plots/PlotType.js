import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardTitle,
  Container,
  Form,
  FormGroup,
  Input,
  Row,
  Col
} from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const Plot_type = () => {
  const [plot_type, setPlot_type] = useState({});
  const [plotTypesList, setPlotTypesList] = useState([]);
  const navigate = useNavigate();
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  const handleChange = (e) => {
    setPlot_type({ ...plot_type, [e.target.name]: e.target.value });
  };

  const handlePlot_type = async (e) => {
    e.preventDefault();
    await sendData(plot_type);
    fetchPlotTypes();
    setPlot_type({});
  };

  const sendData = async (plot_type) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return console.error("No token found.");
      }

      await axios.post(
        `${backendUrl}/plottypes`,
        plot_type,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Plot-Type added");
    } catch (error) {
      console.error("Error adding plot_type:", error);
      toast.error("Unable to add plot-type");
    }
  };

  const fetchPlotTypes = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return console.error("No token found.");
      }

      const response = await axios.get(`${backendUrl}/plottypes`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPlotTypesList(response.data);
    } catch (error) {
      console.error("Error fetching plot types:", error);
      toast.error("Unable to fetch plot-types");
    }
  };

  const deletePlotType = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        return console.error("No token found.");
      }

      await axios.delete(`${backendUrl}/plottypes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Plot-Type deleted");
      fetchPlotTypes();
    } catch (error) {
      console.error("Error deleting plot_type:", error);
      toast.error("Failed to delete plot-type");
    }
  };

  useEffect(() => {
    fetchPlotTypes();
  }, []);

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <CardBody>
              <CardTitle tag="h5" className="text-center mb-3 text-primary">
                Add Plot Type
              </CardTitle>
              <Form onSubmit={handlePlot_type}>
                <FormGroup>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter plot type name"
                    value={plot_type.name || ""}
                    onChange={handleChange}
                  />
                </FormGroup>
                <div className="d-flex justify-content-between">
                  <Button type="submit" color="primary">
                    Add
                  </Button>
                  <Button
                    type="reset"
                    color="secondary"
                    onClick={() => navigate("/admin-dashboard/plots")}  
                  >
                    Back
                  </Button>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <h5 className="text-center my-4 text-success">Available Plot Types</h5>
      <Row className="justify-content-center">
        <Col md={6}>
          {plotTypesList.length > 0 ? (
            plotTypesList.map((pt, index) => (
              <div
                key={index}
                className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
                style={{ fontSize: "0.9rem", background: "#f8f9fa" }}
              >
                <span>{pt.name}</span>
                <Button
                  color="danger"
                  size="sm"
                  onClick={() => deletePlotType(pt.id)}
                  style={{ padding: "0.2rem 0.6rem", fontSize: "0.75rem" }}
                >
                  Delete
                </Button>
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No plot types found.</p>
          )}
        </Col>
      </Row>

      <ToastContainer position="top-center" autoClose={3000} />
    </Container>
  );
};

export default Plot_type;
