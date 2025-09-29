import React from "react";
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Card,
  CardBody
} from "reactstrap";

const LocationDetailsForm = ({
  formData,
  handleLocationChange,
  nextStep,
  prevStep
}) => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <Card
        className="shadow-sm"
        style={{ width: "400px", borderRadius: "8px" }}
      >
        <CardBody>
          <div className="text-center mb-4">
            <h3 className="mb-2">Location Details</h3>
            <p className="text-muted">Specify the location information</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="name">Location Name</Label>
              <Input
                type="text"
                name="name"
                id="name"
                placeholder="Enter location name"
                value={formData.location.name || ""}
                onChange={handleLocationChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="city">City</Label>
              <Input
                type="text"
                name="city"
                id="city"
                placeholder="Enter city"
                value={formData.location.city || ""}
                onChange={handleLocationChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="state">State</Label>
              <Input
                type="text"
                name="state"
                id="state"
                placeholder="Enter state"
                value={formData.location.state || ""}
                onChange={handleLocationChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="country">Country</Label>
              <Input
                type="text"
                name="country"
                id="country"
                placeholder="Enter country"
                value={formData.location.country || ""}
                onChange={handleLocationChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="pincode">Pincode</Label>
              <Input
                type="text"
                name="pincode"
                id="pincode"
                placeholder="Enter pincode"
                value={formData.location.pincode || ""}
                onChange={handleLocationChange}
                required
              />
            </FormGroup>

            <div className="d-flex justify-content-between mt-4">
              <Button color="secondary" onClick={prevStep}>
                Previous
              </Button>
              <Button color="primary" onClick={nextStep}>
                Next Step
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default LocationDetailsForm;
