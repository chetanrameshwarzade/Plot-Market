import React, { useState } from "react";
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Badge,
  Card,
  CardBody
} from "reactstrap";

const TagsForm = ({
  tags,
  setTags,
  nextStep,
  prevStep
}) => {
  const [currentTag, setCurrentTag] = useState("");

  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag("");
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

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
            <h3 className="mb-2">Tags</h3>
            <p className="text-muted">Add relevant tags to help categorize your plot</p>
          </div>

          <Form>
            <FormGroup>
              <Label for="tagInput">Add Tags</Label>
              <Input
                type="text"
                id="tagInput"
                placeholder="Enter a tag and press Enter or click Add"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <div className="mt-2 text-center">
                <Button
                  color="primary"
                  onClick={addTag}
                  disabled={!currentTag.trim()}
                  style={{ minWidth: "100px" }}
                >
                  Add
                </Button>
              </div>
              <small className="text-muted d-block mt-1 text-center">
              </small>
            </FormGroup>

            {tags.length > 0 && (
              <FormGroup>
                <Label>Current Tags:</Label>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  {tags.map((tag, index) => (
                    <Badge
                      key={index}
                      color="primary"
                      className="d-flex align-items-center gap-1"
                    >
                      {tag}
                      <button
                        type="button"
                        className="btn-close btn-close-white"
                        style={{ fontSize: "0.7rem" }}
                        onClick={() => removeTag(tag)}
                        aria-label="Remove tag"
                      >
                        ×
                      </button>
                    </Badge>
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

export default TagsForm;
