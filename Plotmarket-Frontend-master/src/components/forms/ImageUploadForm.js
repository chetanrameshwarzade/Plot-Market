import React, { useRef } from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody } from "reactstrap";

const ImageUploadForm = ({
  images,
  setImages,
  handleSubmit,
  prevStep
}) => {
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => {
      const isValidType = file.type.startsWith('image/');
      const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
      return isValidType && isValidSize;
    });

    if (validFiles.length !== files.length) {
      alert("Some files were skipped. Please ensure all files are images under 5MB.");
    }

    setImages(prevImages => [...prevImages, ...validFiles]);
  };

  const removeImage = (indexToRemove) => {
    setImages(prevImages => prevImages.filter((_, index) => index !== indexToRemove));
  };

  const getImagePreview = (image) => {
    if (typeof image === 'string') {
      return `http://localhost:8081/${image}`;
    } else {
      return URL.createObjectURL(image);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <Card className="shadow-sm" style={{ maxWidth: "400px", width: "100%" }}>
        <CardBody>
          {/* Show the first uploaded image as banner */}
          {images.length > 0 && (
            <div className="text-center mb-3">
              <img 
                src={getImagePreview(images[0])}
                alt="Preview"
                className="img-fluid rounded"
                style={{ maxHeight: "200px", objectFit: "cover" }}
              />
              <Button 
                color="danger" 
                size="sm" 
                className="mt-2"
                onClick={() => removeImage(0)}
              >
                Remove Image
              </Button>
            </div>
          )}

          <h4 className="text-center mb-3">Upload Plot Image</h4>
          <Form>
            <FormGroup>
              <Label for="imageUpload">Select Image</Label>
              <Input
                type="file"
                id="imageUpload"
                ref={fileInputRef}
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />
              <small className="text-muted">
                Supported: JPG, PNG, GIF. Max: 5MB each.
              </small>
            </FormGroup>

            <div className="d-flex justify-content-between mt-4">
              <Button color="secondary" onClick={prevStep}>
                Previous
              </Button>
              <Button 
                color="success" 
                onClick={handleSubmit}
                disabled={images.length === 0}
              >
                Submit Plot
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default ImageUploadForm;
