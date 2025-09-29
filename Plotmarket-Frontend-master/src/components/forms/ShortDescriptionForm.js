import React from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody } from "reactstrap";

const ShortDescriptionForm = ({
  formData,
  handleDescriptionChange,
  nextStep,
  prevStep
}) => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <Card className="shadow-sm" style={{ width: "400px", borderRadius: "8px" }}>
        <CardBody>
          <div className="text-center mb-4">
            <h3 className="mb-2">Short Description</h3>
            <p className="text-muted">Provide a brief description of the plot</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="shortDescription">Short Description</Label>
              <Input
                type="textarea"
                name="shortDescription"
                id="shortDescription"
                placeholder="Enter a brief description (max 200 characters)"
                rows="4"
                maxLength="200"
                value={formData.shortDescription || ""}
                onChange={handleDescriptionChange}
                required
              />
              <small className="text-muted d-block mt-1 text-end">
                {formData.shortDescription ? formData.shortDescription.length : 0}/200 characters
              </small>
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

export default ShortDescriptionForm;
