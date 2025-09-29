import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Card,
  CardText,
  Button,
  Spinner,
  Row,
  Col,
  ListGroup,
  ListGroupItem
} from "reactstrap";

const AdminPlotDetails = () => {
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
        headers: { Authorization: `Bearer ${token}` }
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
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((response) => {
        const uniqueImages = [...new Set(response.data)];
        setImages(uniqueImages);
      })
      .catch((err) => {
        console.error("Failed to fetch images:", err);
      });
  }, [id]);

  const handleApprove = () => {
    const token = localStorage.getItem("token");
    axios
      .put(
        `${backendUrl}/admin/plot/status`,
        { plotId: id, status: "LIVE", reason: "Approved by admin" }, // ✅ static reason added
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Plot Approved");
        navigate("/admin-dashboard");
      });
  };

  const handleReject = () => {
    navigate(`/admin/reject/${id}`);
  };

  if (loading) return <Spinner color="primary" />;
  if (error) return <p>{error}</p>;
  if (!plot) return <p>No plot found.</p>;

  return (
    <div className="container mt-4" style={{ maxWidth: "1000px" }}>
      <Card className="shadow-sm p-4" style={{ borderRadius: "12px" }}>
        {/* Profile and Action Buttons */}
        <div className="text-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            style={{ width: "80px", height: "80px", borderRadius: "50%" }}
          />
          <p className="fw-bold mt-2 mb-2">{plot.userName}</p>
          <div className="d-flex justify-content-center gap-3">
            <Button size="sm" color="success" onClick={handleApprove}>
              Approve
            </Button>
            <Button size="sm" color="danger" onClick={handleReject}>
              Reject
            </Button>
          </div>
        </div>

        {/* Images and Info/Amenities */}
        <Row className="mb-3">
          {/* Left Large Image + Info */}
          <Col md="6">
            <Card className="p-2 shadow-sm mb-3" style={{ borderRadius: "8px" }}>
              {images[0] && (
                <img
                  src={`http://localhost:8081/${images[0]}`}
                  alt="Main"
                  className="img-fluid rounded"
                  style={{
                    height: "230px",  // ✅ matched height with 2 small images + gap
                    objectFit: "cover",
                    width: "100%"
                  }}
                />
              )}
            </Card>

            {/* Info Section */}
            <Card
              className="p-3 shadow-sm"
              style={{ borderRadius: "8px", fontSize: "0.85rem" }}
            >
              <h6 className="fw-bold mb-2">Info</h6>
              <CardText>
                <strong>Size:</strong> {plot.size} sq.ft
              </CardText>
              <CardText>
                <strong>Price:</strong> ₹{plot.price?.toLocaleString()}
              </CardText>
              <CardText>
                <strong>Status:</strong> {plot.status}
              </CardText>
              <CardText>
                <strong>Type:</strong> {plot.plotTypeName}
              </CardText>
              <CardText>
                <strong>Subtype:</strong> {plot.subTypeName}
              </CardText>
              <CardText>
                <strong>Location:</strong> {plot.locationName}
              </CardText>
              <CardText>
                <strong>City:</strong> {plot.city}
              </CardText>
              <CardText>
                <strong>State:</strong> {plot.state}
              </CardText>
              <CardText>
                <strong>Country:</strong> {plot.country}
              </CardText>
              <CardText>
                <strong>Pincode:</strong> {plot.pincode}
              </CardText>
            </Card>
          </Col>

          {/* Right Four Small Images + Amenities */}
          <Col md="6">
            <Row className="g-2 mb-3">
              {[1, 2, 3, 4].map((i) => (
                <Col xs="6" key={i}>
                  <Card className="shadow-sm" style={{ borderRadius: "8px" }}>
                    {images[i] ? (
                      <img
                        src={`http://localhost:8081/${images[i]}`}
                        alt={`Image ${i + 1}`}
                        className="img-fluid rounded"
                        style={{
                          height: "110px",
                          objectFit: "cover",
                          width: "100%"
                        }}
                      />
                    ) : (
                      <div
                        style={{ height: "110px", backgroundColor: "#f2f2f2" }}
                      />
                    )}
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Amenities Section */}
            <Card
              className="p-3 shadow-sm"
              style={{ borderRadius: "8px", fontSize: "0.85rem" }}
            >
              <h6 className="fw-bold mb-2">Amenities</h6>
              {plot.amenities?.length > 0 ? (
                <ListGroup flush>
                  {plot.amenities.map((amenity, index) => (
                    <ListGroupItem key={index} className="py-1 border-0">
                      <span className="me-2">🔹</span> {amenity}
                    </ListGroupItem>
                  ))}
                </ListGroup>
              ) : (
                <CardText>No amenities listed.</CardText>
              )}
            </Card>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default AdminPlotDetails;
