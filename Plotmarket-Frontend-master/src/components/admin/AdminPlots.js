import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Row,
  Col,
  Spinner,
  Button
} from "reactstrap";
import CardItem from "../user/CardItem";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import commonSliderSettings from "../../utils/Slider";
const backendUrl = process.env.REACT_APP_BACKEND_URL;

const AdminAllPlots = () => {

  const [plots, setPlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imagesMap, setImagesMap] = useState({});
  const [statusFilter, setStatusFilter] = useState("REVIEW");

  const token = localStorage.getItem("token");


  const fetchPlotsByStatus = async (status) => {
    setLoading(true);
    try {
      const response = await axios.get(`${backendUrl}/admin/by-status`, {
        params: { status },
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setPlots(response.data);

      // Fetch images
      const imagePromises = response.data.map(plot =>
        axios.get(`${backendUrl}/image/${plot.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
          .then(res => [plot.id, [...new Set(res.data)]])
          .catch(() => [plot.id, []])
      );

      const imagesArray = await Promise.all(imagePromises);
      const imageMap = Object.fromEntries(imagesArray);
      setImagesMap(imageMap);

    } catch (error) {
      console.error("Failed to fetch plots", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlotsByStatus(statusFilter);
  }, [statusFilter]);


  return (
    <div className="p-4" style={{ overflowY: "auto" }}>
      <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Status filter buttons */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap" style={{ marginTop: "30px" }}>
          <div className="d-flex flex-wrap gap-2">
            {["REVIEW", "DISABLED", "LIVE"].map((status) => (
              <Button
                key={status}
                color={statusFilter === status ? "primary" : "light"}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </Button>
            ))}
          </div>
          <div style={{ width: "100px" }}></div>
        </div>

        {/* Plot cards */}
        {loading ? (
          <div className="text-center mt-4">
            <Spinner color="primary" />
          </div>
        ) : plots.length === 0 ? (
          <p className="text-center">No plots found for selected filter.</p>
        ) : (
          <Row xs="1" sm="2" md="3" lg="4" className="g-4">
            {plots.map((plot) => (
              <Col key={plot.id} className="d-flex">
                <CardItem
                  plot={plot}
                  images={imagesMap[plot.id] || []}
                  sliderSettings={commonSliderSettings}
                  showActions={false}
                />
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );

};

export default AdminAllPlots;
