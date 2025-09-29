import React from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody } from "reactstrap";

const PlotDetailsForm = ({
  formData,
  plotTypes,
  subTypes,
  handlePlotChange,
  handlePlotTypeChange,
  handleSubTypeChange,
  nextStep
}) => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card className="shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
        <CardBody>
          <div className="text-center mb-4">
            <h3>Plot Details</h3>
            <p className="text-muted">Enter basic plot information</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="size">Plot Size (BHK)</Label>
              <Input
                type="text"
                name="size"
                id="size"
                placeholder="Enter plot size"
                value={formData.plot.size || ""}
                onChange={handlePlotChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="price">Price (₹)</Label>
              <Input
                type="number"
                name="price"
                id="price"
                placeholder="Enter price"
                value={formData.plot.price || ""}
                onChange={handlePlotChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="plotType">Plot Type</Label>
              <Input
                type="select"
                name="plotType"
                id="plotType"
                value={formData.plotTypeId || ""}
                onChange={handlePlotTypeChange}
                required
              >
                <option value="">Select Plot Type</option>
                {plotTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </Input>
            </FormGroup>

            <FormGroup>
              <Label for="subType">Sub Type</Label>
              <Input
                type="select"
                name="subType"
                id="subType"
                value={formData.subTypeId || ""}
                onChange={handleSubTypeChange}
                required
                disabled={!formData.plotTypeId}
              >
                <option value="">Select Sub Type</option>
                {subTypes.map((subType) => (
                  <option key={subType.id} value={subType.id}>
                    {subType.name}
                  </option>
                ))}
              </Input>
            </FormGroup>

            <div className="text-center mt-4">
              <Button color="primary" onClick={nextStep} block>
                Next Step
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default PlotDetailsForm;
