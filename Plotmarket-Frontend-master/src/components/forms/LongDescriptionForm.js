import React from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody } from "reactstrap";

const LongDescriptionForm = ({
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
      <Card className="shadow-sm" style={{ width: "500px", borderRadius: "8px" }}>
        <CardBody>
          <div className="text-center mb-4">
            <h3 className="mb-2">Detailed Description</h3>
            <p className="text-muted">Provide a detailed description of the plot</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="longDescription">Detailed Description</Label>
              <Input
                type="textarea"
                name="longDescription"
                id="longDescription"
                placeholder="Enter a detailed description of the plot, including features, benefits, and any other relevant information..."
                rows="6"
                value={formData.longDescription || ""}
                onChange={handleDescriptionChange}
                required
              />
              <small className="text-muted d-block mt-1">
                Provide comprehensive details about the plot to help potential buyers.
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

export default LongDescriptionForm;
