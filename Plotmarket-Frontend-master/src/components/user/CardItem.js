import React from "react";
import { Card, CardBody, CardText, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from "react-icons/fa";
import Slider from "react-slick";

const CardItem = ({
  plot,
  images = [],
  liked = false,
  bookmarked = false,
  onLike,
  onBookmark,
  sliderSettings,
  showEditButton = false,
  onEdit = () => { },
  showActions = true,
  showCompareButton = false,
  onCompare = () => { },
  variant = "default",
  className = ""
}) => {
  const navigate = useNavigate();

  const handleView = () => {
    const role = localStorage.getItem("role");
    if (role === "ADMIN") {
      navigate(`/admin/plots/${plot.id}`);
    } else {
      navigate(`/plots/${plot.id}`);
    }
  };

  return (
    <Card
      className="shadow-sm mb-4"
      style={{
        height: "100%",
        borderRadius: "16px",
        overflow: "hidden",
        position: "relative",
        transition: "transform 0.2s, box-shadow 0.2s"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
      }}
    >
      {/* Action Icons (Like & Bookmark) */}
      {showActions && (
        <div
          className="card-actions"
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 10,
            display: "flex",
            gap: "8px",
            background: "rgba(255, 255, 255, 0.9)",
            borderRadius: "20px",
            padding: "4px",
            backdropFilter: "blur(10px)"
          }}
        >
          <Button
            color="link"
            size="sm"
            onClick={() => onLike(plot.id)}
            style={{
              color: liked ? "#e74c3c" : "#95a5a6",
              fontSize: "1.1rem",
              padding: "4px 8px",
              transition: "all 0.2s ease"
            }}
            className="action-btn"
          >
            {liked ? <FaHeart /> : <FaRegHeart />}
          </Button>
          <Button
            color="link"
            size="sm"
            onClick={() => onBookmark(plot.id)}
            style={{
              color: bookmarked ? "#f39c12" : "#95a5a6",
              fontSize: "1.1rem",
              padding: "4px 8px",
              transition: "all 0.2s ease"
            }}
            className="action-btn"
          >
            {bookmarked ? <FaBookmark /> : <FaRegBookmark />}
          </Button>
        </div>
      )}

      {/* Image Slider */}
      <div
        className="card-image-container"
        style={{
          height: variant === "compact" ? "180px" : "220px",
          width: "100%",
          overflow: "hidden",
          position: "relative"
        }}
      >
        {images.length > 0 ? (
          <Slider {...sliderSettings}>
            {images.map((imgPath, idx) => (
              <div key={idx}>
                <img
                  src={`http://localhost:8081/${imgPath}`}
                  alt={`Plot ${plot.id}`}
                  style={{
                    width: "100%",
                    height: variant === "compact" ? "180px" : "220px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                  }}
                />
              </div>
            ))}
          </Slider>
        ) : (
          <div
            className="no-image-placeholder d-flex align-items-center justify-content-center text-muted"
            style={{
              height: variant === "compact" ? "180px" : "220px",
              background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
              fontSize: "0.9rem",
              fontWeight: "500"
            }}
          >
            📷 No images available
          </div>
        )}

        {/* Image count indicator */}
        {images.length > 1 && (
          <div
            className="image-count"
            style={{
              position: "absolute",
              bottom: "8px",
              left: "8px",
              background: "rgba(0, 0, 0, 0.7)",
              color: "white",
              padding: "2px 8px",
              borderRadius: "12px",
              fontSize: "0.75rem",
              fontWeight: "500"
            }}
          >
            {images.length} photos
          </div>
        )}
      </div>

      {/* Plot Info */}
      <CardBody
        className="d-flex flex-column justify-content-between p-3"
        style={{
          background: "rgba(255, 255, 255, 0.98)",
          minHeight: variant === "compact" ? "140px" : "160px"
        }}
      >
        <div className="plot-info">
          {/* Price - Most prominent */}
          <div className="price-section mb-2">
            <h5 className="mb-0" style={{
              color: "#2c3e50",
              fontWeight: "700",
              fontSize: "1.2rem"
            }}>
              ₹{plot.price?.toLocaleString() || "N/A"}
            </h5>
            <small className="text-muted">{plot.size} sq.ft</small>
          </div>

          {/* Location */}
          <CardText className="mb-1" style={{
            fontSize: "0.9rem",
            color: "#34495e",
            fontWeight: "600"
          }}>
            📍 {plot.locationName}
          </CardText>

          {/* Additional info for detailed variant */}
          {variant === "detailed" && (
            <>
              <CardText className="mb-1" style={{ fontSize: "0.85rem", color: "#7f8c8d" }}>
                <strong>Type:</strong> {plot.plotTypeName || "N/A"}
              </CardText>
              <CardText className="mb-1" style={{ fontSize: "0.85rem", color: "#7f8c8d" }}>
                <strong>City:</strong> {plot.city || "N/A"}
              </CardText>
            </>
          )}

          {/* Posted by info */}
          <CardText className="mb-0" style={{ fontSize: "0.8rem", color: "#95a5a6" }}>
            Posted by {plot.userName}
          </CardText>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons mt-3 d-flex gap-2 flex-wrap">
          <Button
            color="primary"
            size="sm"
            onClick={handleView}
            style={{
              borderRadius: "20px",
              padding: "6px 16px",
              fontWeight: "600",
              fontSize: "0.85rem",
              flex: "1",
              minWidth: "70px"
            }}
          >
            View Details
          </Button>

          {showEditButton && (
            <Button
              color="warning"
              size="sm"
              onClick={onEdit}
              style={{
                borderRadius: "20px",
                padding: "6px 16px",
                fontWeight: "600",
                fontSize: "0.85rem"
              }}
            >
              Edit
            </Button>
          )}

          {showCompareButton && (
            <Button
              color="success"
              size="sm"
              onClick={() => onCompare(plot)}
              style={{
                borderRadius: "20px",
                padding: "6px 16px",
                fontWeight: "600",
                fontSize: "0.85rem"
              }}
            >
              Compare
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default CardItem;
