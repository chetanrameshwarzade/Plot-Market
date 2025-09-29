import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Spinner, Row, Col,
  Container
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import CardItem from "./CardItem";
import commonSliderSettings from "../../utils/Slider";

import 'react-toastify/dist/ReactToastify.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const token = localStorage.getItem("token");
const userId = JSON.parse(localStorage.getItem("userId"));
const backendUrl = process.env.REACT_APP_BACKEND_URL;

const LikedPlots = () => {
  const [plots, setPlots] = useState([]);
  const [imagesMap, setImagesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [likedPlotIds, setLikedPlotIds] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      toast.warning("Please log in to view liked plots");
      navigate("/login");
      return;
    }

    axios.get(`${backendUrl}/interaction/liked?userId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(async (response) => {
        const likedPlots = response.data;
        setPlots(likedPlots);

        // Set all plots as liked since this is the liked plots page
        const likedIds = new Set(likedPlots.map(plot => plot.id));
        setLikedPlotIds(likedIds);

        const imagePromises = likedPlots.map(plot =>
          axios.get(`${backendUrl}/image/${plot.id}`, {
            headers: { Authorization: `Bearer ${token}` }
          }).then(res => [plot.id, [...new Set(res.data)]])
            .catch(() => [plot.id, []])
        );

        const imagesArray = await Promise.all(imagePromises);
        const imageMap = Object.fromEntries(imagesArray);
        setImagesMap(imageMap);

        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to fetch liked plots.");
        setLoading(false);
      });
  }, [navigate]);

  const handleUnlike = async (plotId) => {
    try {
      await axios.delete(`${backendUrl}/interaction/like`, {
        params: { userId, plotId },
        headers: { Authorization: `Bearer ${token}` }
      });

      // Remove from local state
      setPlots(plots.filter(plot => plot.id !== plotId));
      setLikedPlotIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(plotId);
        return newSet;
      });

      toast.success("Plot removed from wishlist");
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove plot from wishlist");
    }
  };

  const addToCompare = (plot) => {
    if (!userId) {
      toast.error("Please log in to compare plots.");
      return;
    }

    axios.post(`${backendUrl}/comparison/add`, null, {
      params: {
        userId: userId,
        plotId: plot.id
      },
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => {
        toast.success("Plot added for comparison.");
        navigate("/compare");
      })
      .catch((error) => {
        console.error(error);
        if (error.response && error.response.status === 409) {
          toast.info("Plot already added for comparison.");
        } else {
          toast.error("Failed to add plot for comparison.");
        }
      });
  };

  if (loading) return <Spinner color="primary" />;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <Container className="py-4">
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="text-center mb-4">
        <h2 className="gradient-text mb-2">❤️ Your Wishlist</h2>
        <p className="text-muted">Plots you've saved for later</p>
      </div>

      {plots.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-3" style={{ fontSize: "4rem", opacity: 0.3 }}>💔</div>
          <h4 className="text-muted">No liked plots yet</h4>
          <p className="text-muted">Start exploring and save your favorite plots!</p>
        </div>
      ) : (
        <Row className="g-4">
          {plots.map((plot) => (
            <Col md="6" lg="4" key={plot.id} className="d-flex">
              <CardItem
                plot={plot}
                images={imagesMap[plot.id] || []}
                liked={likedPlotIds.has(plot.id)}
                bookmarked={false} // We don't show bookmark status on liked plots page
                onLike={handleUnlike}
                onBookmark={() => {}} // No bookmark functionality on this page
                sliderSettings={commonSliderSettings}
                showActions={true}
                showCompareButton={true}
                onCompare={addToCompare}
                variant="detailed"
                className="fade-in-up"
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default LikedPlots;
