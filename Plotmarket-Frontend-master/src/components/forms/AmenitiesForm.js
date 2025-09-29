import React, { useState } from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody } from "reactstrap";

const AmenitiesForm = ({
  selectedAmenities,
  handleAmenitiesChange,
  nextStep,
  prevStep
}) => {
  const [customAmenity, setCustomAmenity] = useState("");
  const [selectedAmenityOption, setSelectedAmenityOption] = useState("");

  const predefinedAmenities = [
    "Swimming Pool",
    "Gym/Fitness Center",
    "Parking",
    "Security",
    "Garden/Landscaping",
    "Playground",
    "Club House",
    "Power Backup",
    "Water Supply",
    "Sewage Treatment",
    "CCTV Surveillance",
    "Intercom Facility",
    "Elevator",
    "Fire Safety",
    "Waste Management",
    "Street Lighting",
    "Boundary Wall",
    "Gated Community",
    "Near School",
    "Near Hospital",
    "Near Shopping Mall",
    "Public Transport"
  ];

  const addPredefinedAmenity = () => {
    if (
      selectedAmenityOption &&
      !selectedAmenities.includes(selectedAmenityOption)
    ) {
      handleAmenitiesChange([...selectedAmenities, selectedAmenityOption]);
      setSelectedAmenityOption("");
    }
  };

  const addCustomAmenity = () => {
    if (customAmenity.trim() && !selectedAmenities.includes(customAmenity.trim())) {
      handleAmenitiesChange([...selectedAmenities, customAmenity.trim()]);
      setCustomAmenity("");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}
    >
      <Card className="shadow-sm" style={{ width: "500px", borderRadius: "8px" }}>
        <CardBody>
          <div className="text-center mb-4">
            <h3>Amenities</h3>
            <p className="text-muted">Select or add amenities for your plot</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="predefinedAmenities">Select Predefined Amenity</Label>
              <div className="d-flex gap-2">
                <Input
                  type="select"
                  id="predefinedAmenities"
                  value={selectedAmenityOption}
                  onChange={(e) => setSelectedAmenityOption(e.target.value)}
                  style={{ maxWidth: "300px" }}
                >
                  <option value="">-- Select Amenity --</option>
                  {predefinedAmenities.map((amenity) => (
                    <option key={amenity} value={amenity}>
                      {amenity}
                    </option>
                  ))}
                </Input>
                <Button
                  color="secondary"
                  onClick={addPredefinedAmenity}
                  disabled={!selectedAmenityOption}
                  style={{ padding: "0.375rem 0.75rem" }}
                >
                  Add
                </Button>
              </div>
            </FormGroup>

            <FormGroup className="mt-3">
              <Label for="customAmenity">Add Custom Amenity</Label>
              <div className="d-flex gap-2">
                <Input
                  type="text"
                  id="customAmenity"
                  placeholder="Enter custom amenity"
                  value={customAmenity}
                  onChange={(e) => setCustomAmenity(e.target.value)}
                  style={{ maxWidth: "300px" }}
                />
                <Button
                  color="secondary"
                  onClick={addCustomAmenity}
                  disabled={!customAmenity.trim()}
                  style={{ padding: "0.375rem 0.75rem" }}
                >
                  Add
                </Button>
              </div>
            </FormGroup>

            {selectedAmenities.length > 0 && (
              <FormGroup className="mt-3">
                <Label>Selected Amenities ({selectedAmenities.length}):</Label>
                <div className="mt-2">
                  {selectedAmenities.map((amenity, index) => (
                    <span key={index} className="badge bg-primary me-2 mb-1">
                      {amenity}
                    </span>
                  ))}
                </div>
              </FormGroup>
            )}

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

export default AmenitiesForm;
