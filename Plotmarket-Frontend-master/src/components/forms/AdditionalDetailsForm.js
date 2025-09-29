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

const AdditionalDetailsForm = ({
  formData,
  handleAdditionalDetailsChange,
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
            <h3 className="mb-2">Additional Details</h3>
            <p className="text-muted">Provide additional plot information</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="areaSqft">Area (sq.ft)</Label>
              <Input
                type="number"
                name="areaSqft"
                id="areaSqft"
                placeholder="Enter area in sq.ft"
                value={formData.additionalDetails.areaSqft || ""}
                onChange={handleAdditionalDetailsChange}
              />
            </FormGroup>

            <FormGroup>
              <Label for="mobileNumber">Mobile Number</Label>
              <Input
                type="tel"
                name="mobileNumber"
                id="mobileNumber"
                placeholder="Enter mobile number"
                value={formData.additionalDetails.mobileNumber || ""}
                onChange={handleAdditionalDetailsChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="nearby">Nearby Landmarks</Label>
              <Input
                type="textarea"
                name="nearby"
                id="nearby"
                placeholder="Describe nearby landmarks, facilities, etc."
                rows="3"
                value={formData.additionalDetails.nearby || ""}
                onChange={handleAdditionalDetailsChange}
              />
            </FormGroup>

            <FormGroup>
              <Label for="addressLine1">Address Line 1</Label>
              <Input
                type="text"
                name="addressLine1"
                id="addressLine1"
                placeholder="Enter address line 1"
                value={formData.additionalDetails.addressLine1 || ""}
                onChange={handleAdditionalDetailsChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="addressLine2">Address Line 2</Label>
              <Input
                type="text"
                name="addressLine2"
                id="addressLine2"
                placeholder="Enter address line 2 (optional)"
                value={formData.additionalDetails.addressLine2 || ""}
                onChange={handleAdditionalDetailsChange}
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

export default AdditionalDetailsForm;
