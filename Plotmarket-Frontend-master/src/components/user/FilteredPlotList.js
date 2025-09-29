import React, { useEffect, useState } from "react";
import axios from "axios";
import { Spinner, Row, Col } from "reactstrap";
import CardItem from "./CardItem";
import commonSliderSettings from "../../utils/Slider";
import { useLocation, useNavigate } from "react-router-dom";

const FilteredPlotList = () => {
  const { search } = useLocation();
  const navigate = useNavigate();

  const getFiltersFromUrl = () => {
    const params = new URLSearchParams(search);
    return {
      city: params.get("city") || "",
      size: params.get("size") || "",
      price: params.get("price") || "",
      plotType: params.get("plotType") || "",
      area: params.get("area") || "",
      location: params.get("location") || ""
    };
  };

  const [filters, setFilters] = useState(getFiltersFromUrl());
  const [plots, setPlots] = useState([]);
  const [imagesMap, setImagesMap] = useState({});
  const [likedPlotIds, setLikedPlotIds] = useState(new Set());
  const [bookmarkedPlotIds, setBookmarkedPlotIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const backendUrl = process.env.REACT_APP_BACKEND_URL;
  const token = localStorage.getItem("token");
  const userId = JSON.parse(localStorage.getItem("userId"));

  useEffect(() => {
    const urlFilters = getFiltersFromUrl();
    setFilters(urlFilters);
    fetchFilteredPlots(urlFilters);
  }, [search]);

  useEffect(() => {
    if (token) {
      fetchLikedPlots();
      fetchBookmarkedPlots();
    }
  }, []);

  const fetchFilteredPlots = async (filterValues) => {
    try {
      setLoading(true);
      const response = await axios.post(`${backendUrl}/plots/filter`, filterValues, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const plotsData = response.data;
      setPlots(plotsData);

      const imagePromises = plotsData.map((plot) =>
        axios
          .get(`${backendUrl}/image/${plot.id}`)
          .then((res) => [plot.id, [...new Set(res.data)]])
          .catch(() => [plot.id, []])
      );

      const imageResults = await Promise.all(imagePromises);
      setImagesMap(Object.fromEntries(imageResults));
    } catch (err) {
      console.error(err);
      setError("Failed to fetch filtered plots or images");
    } finally {
      setLoading(false);
    }
  };

  const fetchLikedPlots = async () => {
    try {
      const res = await axios.get(`${backendUrl}/interaction/liked`, {
        params: { userId },
        headers: { Authorization: `Bearer ${token}` },
      });
      setLikedPlotIds(new Set(res.data.map((p) => p.id)));
    } catch (err) {
      console.error("Failed to fetch liked plots", err);
    }
  };

  const fetchBookmarkedPlots = async () => {
    try {
      const res = await axios.get(`${backendUrl}/interaction/bookmarked`, {
        params: { userId },
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookmarkedPlotIds(new Set(res.data.map((p) => p.id)));
    } catch (err) {
      console.error("Failed to fetch bookmarked plots", err);
    }
  };

  const toggleLike = async (plotId) => {
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      if (likedPlotIds.has(plotId)) {
        await axios.delete(`${backendUrl}/interaction/like`, {
          headers: { Authorization: `Bearer ${token}` },
          data: { plotId },
        });
        setLikedPlotIds((prev) => {
          const updated = new Set(prev);
          updated.delete(plotId);
          return updated;
        });
      } else {
        await axios.post(
          `${backendUrl}/interaction/like`,
          { plotId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setLikedPlotIds((prev) => new Set(prev).add(plotId));
      }
    } catch (err) {
      console.error("Like toggle error:", err);
    }
  };

  const toggleBookmark = async (plotId) => {
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      if (bookmarkedPlotIds.has(plotId)) {
        await axios.delete(`${backendUrl}/interaction/bookmark`, {
          headers: { Authorization: `Bearer ${token}` },
          data: { plotId },
        });
        setBookmarkedPlotIds((prev) => {
          const updated = new Set(prev);
          updated.delete(plotId);
          return updated;
        });
      } else {
        await axios.post(
          `${backendUrl}/interaction/bookmark`,
          { plotId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setBookmarkedPlotIds((prev) => new Set(prev).add(plotId));
      }
    } catch (err) {
      console.error("Bookmark toggle error:", err);
    }
  };

  if (loading) return <div className="text-center mt-5"><Spinner color="primary" /></div>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div className="container mt-4">
      <Row>
        {plots.map((plot, idx) => (
          <Col md="6" lg="4" key={idx} className={idx >= 3 ? "mt-4" : ""}>
            <CardItem
              plot={plot}
              images={imagesMap[plot.id] || []}
              liked={likedPlotIds.has(plot.id)}
              bookmarked={bookmarkedPlotIds.has(plot.id)}
              onLike={() => toggleLike(plot.id)}
              onBookmark={() => toggleBookmark(plot.id)}
              sliderSettings={commonSliderSettings}
              showEditButton={false}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default FilteredPlotList;
