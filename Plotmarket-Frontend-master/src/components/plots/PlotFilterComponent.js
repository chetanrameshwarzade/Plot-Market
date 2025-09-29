import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardBody,
  Row,
  Col,
  Button,
  Input,
  Label,
  FormGroup
} from "reactstrap";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useNavigate } from "react-router-dom";

const PlotFilterComponent = () => {
  const [plotTypes, setPlotTypes] = useState([]);
  const [filters, setFilters] = useState({
    city: "",
    size: "",
    price: 1000000,
    plotType: "",
    area: "",
    location: ""
  });

  const backendUrl = process.env.REACT_APP_BACKEND_URL;
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlotTypes();
  }, []);

  const fetchPlotTypes = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await axios.get(`${backendUrl}/plottypes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlotTypes(response.data);
    } catch (error) {
      console.error("Error fetching plot types", error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSliderChange = (value) => {
    setFilters({ ...filters, price: value });
  };

  const applyFilters = () => {
    const query = new URLSearchParams(filters).toString();
    navigate(`/plots?${query}`);
  };

  return (
    <div className="container">
      <Row className="mt-5 justify-content-end">
        <Col md="4" sm="6" xs="10">
          <Card className="p-3 shadow-sm" style={{ borderRadius: "12px" }}>
            <CardBody>
              <h4 className="text-primary text-center mb-3">Filter Options</h4>
              
              <FormGroup className="mb-2">
                <Label>Plot Type</Label>
                <Input
                  type="select"
                  name="plotType"
                  value={filters.plotType}
                  onChange={handleFilterChange}
                >
                  <option value="">Select Plot Type</option>
                  {plotTypes.map((type) => (
                    <option key={type.id} value={type.name}>
                      {type.name}
                    </option>
                  ))}
                </Input>
              </FormGroup>

              <FormGroup className="mb-2">
                <Label>City</Label>
                <Input
                  type="text"
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                  placeholder="Enter city"
                />
              </FormGroup>

              <FormGroup className="mb-2">
                <Label>Size (sq.ft)</Label>
                <Input
                  type="number"
                  name="size"
                  value={filters.size}
                  onChange={handleFilterChange}
                  placeholder="Enter size"
                />
              </FormGroup>

              <FormGroup className="mb-3">
                <Label>Max Price: ₹{Number(filters.price).toLocaleString()}</Label>
                <Slider
                  min={100000}
                  max={10000000}
                  step={50000}
                  value={filters.price}
                  onChange={handleSliderChange}
                />
              </FormGroup>

              <div className="text-center">
                <Button color="primary" size="sm" onClick={applyFilters}>
                  Apply Filters
                </Button>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PlotFilterComponent;
