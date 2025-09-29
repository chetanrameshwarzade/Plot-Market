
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
const userId = JSON.parse(localStorage.getItem("userId")); // Ensure this is stored at login
const backendUrl = process.env.REACT_APP_BACKEND_URL;

const BookmarkedPlots = () => {
  const [plots, setPlots] = useState([]);
  const [imagesMap, setImagesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookmarkedPlotIds, setBookmarkedPlotIds] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      toast.warning("Please log in to view bookmarked plots");
      navigate("/login");
      return;
    }

    // Fetch bookmarked plots for the logged-in user
    axios.get(`${backendUrl}/interaction/bookmarked?userId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(async (response) => {
        const bookmarkedPlots = response.data;
        setPlots(bookmarkedPlots);

        // Set all plots as bookmarked since this is the bookmarked plots page
        const bookmarkedIds = new Set(bookmarkedPlots.map(plot => plot.id));
        setBookmarkedPlotIds(bookmarkedIds);

        // Fetch images for each plot
        const imagePromises = bookmarkedPlots.map(plot =>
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
        setError("Failed to fetch bookmarked plots.");
        setLoading(false);
      });
  }, []);

  const handleUnbookmark = async (plotId) => {
    try {
      await axios.delete(`${backendUrl}/interaction/bookmark`, {
        params: { userId, plotId },
        headers: { Authorization: `Bearer ${token}` }
      });

      // Remove from local state
      setPlots(plots.filter(plot => plot.id !== plotId));
      setBookmarkedPlotIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(plotId);
        return newSet;
      });

      toast.success("Plot removed from bookmarks");
    } catch (error) {
      console.error(error);
      toast.error("Failed to remove plot from bookmarks");
    }
  };

  if (loading) return (
    <div className="text-center mt-5">
      <Spinner color="primary" />
    </div>
  );

  if (error) return (
    <div className="text-center mt-5">
      <p className="text-danger">{error}</p>
    </div>
  );

  return (
    <Container className="py-4">
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="text-center mb-4">
        <h2 className="gradient-text mb-2">🔖 Your Bookmarks</h2>
        <p className="text-muted">Plots you've saved for quick access</p>
      </div>

      {plots.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-3" style={{ fontSize: "4rem", opacity: 0.3 }}>📚</div>
          <h4 className="text-muted">No bookmarked plots yet</h4>
          <p className="text-muted">Bookmark plots to easily find them later!</p>
        </div>
      ) : (
        <Row className="g-4">
          {plots.map((plot) => (
            <Col md="6" lg="4" key={plot.id} className="d-flex">
              <CardItem
                plot={plot}
                images={imagesMap[plot.id] || []}
                liked={false} // We don't show like status on bookmarked plots page
                bookmarked={bookmarkedPlotIds.has(plot.id)}
                onLike={() => {}} // No like functionality on this page
                onBookmark={handleUnbookmark}
                sliderSettings={commonSliderSettings}
                showActions={true}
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

export default BookmarkedPlots;
