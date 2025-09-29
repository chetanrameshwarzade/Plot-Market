import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Spinner,
  ListGroup,
  ListGroupItem,
  Container,
} from "reactstrap";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PlotDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plot, setPlot] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get(`${backendUrl}/plots/allPlots/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setPlot(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch plot details.");
        setLoading(false);
      });

    axios
      .get(`${backendUrl}/image/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        const uniqueImages = [...new Set(response.data)];
        setImages(uniqueImages);
      })
      .catch((err) => {
        console.error("Failed to fetch images:", err);
      });
  }, [id]);

  if (loading) return <Spinner color="primary" />;
  if (error) return <p>{error}</p>;
  if (!plot) return <p>No plot found.</p>;

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
  };

  return (
  <Container fluid className="p-4">
    <div className="container mt-3 mb-3">
      {/* === Top: Image Card === */}
      <Card className="shadow-sm mb-3" style={{ width: "100%", maxWidth: "720px" }}>
        <CardBody>
          <CardTitle tag="h5" className="text-primary mb-3">Plot Images</CardTitle>
          {images.length > 0 && (
            <Slider {...sliderSettings}>
              {images.map((imagePath, index) => (
                <div key={index}>
                  <img
                    src={`http://localhost:8081/${imagePath}`}
                    alt={`Plot Image ${index + 1}`}
                    className="img-fluid rounded"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                      width: "100%"
                    }}
                  />
                </div>
              ))}
            </Slider>
          )}
        </CardBody>
      </Card>

      {/* === Bottom: Plot Info and Amenities Side-by-Side === */}
      <div className="d-flex gap-3 flex-wrap" style={{ maxWidth: "720px" }}>
        {/* Plot Info */}
        <Card className="shadow-sm flex-fill" style={{ width: "48%" }}>
          <CardBody style={{ fontSize: "0.85rem" }}>
            <h6 className="fw-bold mb-2">Plot Info</h6>
            <CardText><strong>Size:</strong> {plot.size} sq.ft</CardText>
            <CardText><strong>Price:</strong> ₹{plot.price?.toLocaleString()}</CardText>
            <CardText><strong>Status:</strong> {plot.status}</CardText>
            <CardText><strong>Type:</strong> {plot.plotTypeName}</CardText>
            <CardText><strong>Subtype:</strong> {plot.subTypeName}</CardText>
            <CardText><strong>Location:</strong> {plot.locationName}</CardText>
            <CardText><strong>City:</strong> {plot.city}</CardText>
            <CardText><strong>State:</strong> {plot.state}</CardText>
            <CardText><strong>Country:</strong> {plot.country}</CardText>
            <CardText><strong>Pincode:</strong> {plot.pincode}</CardText>
            <CardText><small><strong>Posted by:</strong> {plot.userName}</small></CardText>
            <Button size="sm" color="secondary" onClick={() => navigate(-1)}>Back</Button>
          </CardBody>
        </Card>

        {/* Amenities */}
        <Card className="shadow-sm flex-fill" style={{ width: "48%" }}>
          <CardBody style={{ fontSize: "0.85rem" }}>
            <h6 className="fw-bold mb-2">Amenities</h6>
            {plot.amenities?.length > 0 ? (
              <ListGroup flush>
                {plot.amenities.map((amenity, index) => (
                  <ListGroupItem
                    key={index}
                    className="d-flex align-items-center py-1"
                    style={{ fontSize: "0.8rem", border: "none" }}
                  >
                    <span className="me-1">🔹</span> {amenity}
                  </ListGroupItem>
                ))}
              </ListGroup>
            ) : (
              <CardText>No amenities listed.</CardText>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  </Container>
);

};

export default PlotDetails;
