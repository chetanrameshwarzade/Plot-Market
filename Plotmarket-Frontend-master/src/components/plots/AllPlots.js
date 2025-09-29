import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Spinner, Row, Col, Container, Button
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import CardItem from "../user/CardItem";
import commonSliderSettings from "../../utils/Slider";

const AllPlots = () => {
  const [plots, setPlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imagesMap, setImagesMap] = useState({});
  const [likedPlotIds, setLikedPlotIds] = useState(new Set());
  const [bookmarkedPlotIds, setBookmarkedPlotIds] = useState(new Set());
  const [selectedStatus, setSelectedStatus] = useState("REVIEW");
  const navigate = useNavigate();
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  // Get token and userId inside component to ensure fresh values
  const token = localStorage.getItem("token");
  const userId = JSON.parse(localStorage.getItem("userId"));

  const statusOptions = ["REVIEW", "LIVE", "DISABLED"];

  useEffect(() => {
    const fetchPlots = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${backendUrl}/plots/user/by-status`, {
          params: { userId, status: selectedStatus },
          headers: { Authorization: `Bearer ${token}` }
        });

        setPlots(response.data);

        const imagePromises = response.data.map(plot =>
          axios.get(`${backendUrl}/image/${plot.id}`)
            .then(res => [plot.id, [...new Set(res.data)]])
            .catch(() => [plot.id, []])
        );

        const imagesArray = await Promise.all(imagePromises);
        const imageMap = Object.fromEntries(imagesArray);
        setImagesMap(imageMap);

        if (token) {
          await fetchLikedPlots();
          await fetchBookmarkedPlots();
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch plots.");
        setLoading(false);
      }
    };

    const fetchLikedPlots = async () => {
      try {
        const res = await axios.get(`${backendUrl}/interaction/liked`, {
          params: { userId },
          headers: { Authorization: `Bearer ${token}` }
        });
        setLikedPlotIds(new Set(res.data.map(p => p.id)));
      } catch (err) {
        console.error(err);
      }
    };

    const fetchBookmarkedPlots = async () => {
      try {
        const res = await axios.get(`${backendUrl}/interaction/bookmarked`, {
          params: { userId },
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookmarkedPlotIds(new Set(res.data.map(p => p.id)));
      } catch (err) {
        console.error(err);
      }
    };

    fetchPlots();
  }, [selectedStatus, backendUrl, token, userId]);

  const toggleLike = async (plotId) => {
    if (!token) {
      toast.warning("Please login first");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    try {
      if (likedPlotIds.has(plotId)) {
        await axios.delete(`${backendUrl}/interaction/like`, {
          headers: { Authorization: `Bearer ${token}` },
          data: { plotId }
        });
        setLikedPlotIds(prev => {
          const updated = new Set(prev);
          updated.delete(plotId);
          return updated;
        });
      } else {
        await axios.post(`${backendUrl}/interaction/like`, { plotId }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLikedPlotIds(prev => new Set(prev).add(plotId));
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) setTimeout(() => navigate("/login"), 1500);
    }
  };

  const toggleBookmark = async (plotId) => {
    if (!token) {
      toast.warning("Please login first");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }

    try {
      if (bookmarkedPlotIds.has(plotId)) {
        await axios.delete(`${backendUrl}/interaction/bookmark`, {
          headers: { Authorization: `Bearer ${token}` },
          data: { plotId }
        });
        setBookmarkedPlotIds(prev => {
          const updated = new Set(prev);
          updated.delete(plotId);
          return updated;
        });
      } else {
        await axios.post(`${backendUrl}/interaction/bookmark`, { plotId }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookmarkedPlotIds(prev => new Set(prev).add(plotId));
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) setTimeout(() => navigate("/login"), 1500);
    }
  };

  const handleEdit = (plotId) => {
  navigate(`/edit-plot/${plotId}`);
};

  return (
    <Container className="py-4">
      <h2 className="text-center text-primary mb-4">Your Plots</h2>

      {/* === Status Filter Buttons === */}
      <div className="d-flex justify-content-start flex-wrap gap-2 mb-4">
        {statusOptions.map((status) => (
          <Button
            key={status}
            color={selectedStatus === status ? "primary" : "light"}
            onClick={() => setSelectedStatus(status)}
          >
            {status}
          </Button>
        ))}
      </div>

      {/* === Loading & Error States === */}
      {loading ? (
        <div className="text-center mt-4">
          <Spinner color="primary" />
        </div>
      ) : error ? (
        <p className="text-danger text-center">{error}</p>
      ) : plots.length === 0 ? (
        <p className="text-center">No plots found for this status.</p>
      ) : (
        <Row className="mt-4 g-3">
          {plots.map((plot) => (
            <Col md="4" lg="3" key={plot.id} className="d-flex">
              <CardItem
                plot={plot}
                images={imagesMap[plot.id] || []}
                liked={likedPlotIds.has(plot.id)}
                bookmarked={bookmarkedPlotIds.has(plot.id)}
                onLike={toggleLike}
                onBookmark={toggleBookmark}
                sliderSettings={commonSliderSettings}
                showEditButton={plot.status === "REVIEW"}      // 👈 NEW
                onEdit={() => handleEdit(plot.id)}             // 👈 NEW
              />

            </Col>
          ))}
        </Row>
      )}

      <ToastContainer position="top-center" autoClose={3000} />
    </Container>
  );
};

export default AllPlots;
