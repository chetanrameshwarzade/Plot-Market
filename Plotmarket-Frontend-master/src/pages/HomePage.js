import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Input,
  InputGroup,
  InputGroupText,
  Spinner
} from "reactstrap";
import { FaSearch, FaFilter } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import CardItem from "../components/user/CardItem";
import Header from "../components/common/Header";
import commonSliderSettings from "../utils/Slider";

// Constants from local storage and environment
const token = localStorage.getItem("token");
const userId = JSON.parse(localStorage.getItem("userId"));
const backendUrl = process.env.REACT_APP_BACKEND_URL;

const HomePage = () => {
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [filteredPlots, setFilteredPlots] = useState([]);
  const [imagesMap, setImagesMap] = useState({});
  const [likedPlotIds, setLikedPlotIds] = useState(new Set());
  const [bookmarkedPlotIds, setBookmarkedPlotIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [plotTypes, setPlotTypes] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchDone, setSearchDone] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resPlots = await axios.get(`${backendUrl}/plots/allPlots`);
        setFilteredPlots(resPlots.data);
        await fetchImages(resPlots.data);

        const resTypes = await axios.get(`${backendUrl}/plottypes/popular`);
        setPlotTypes(resTypes.data);

        if (token) {
          await fetchLikedPlots();
          await fetchBookmarkedPlots();
        }

        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchImages = async (plots) => {
    const imagePromises = plots.map((plot) =>
      axios
        .get(`${backendUrl}/image/${plot.id}`)
        .then((res) => [plot.id, [...new Set(res.data)]])
        .catch(() => [plot.id, []])
    );
    const imageResults = await Promise.all(imagePromises);
    setImagesMap(Object.fromEntries(imageResults));
  };

  const fetchLikedPlots = async () => {
    try {
      const res = await axios.get(`${backendUrl}/interaction/liked`, {
        params: { userId },
        headers: { Authorization: `Bearer ${token}` }
      });
      setLikedPlotIds(new Set(res.data.map((p) => p.id)));
    } catch (err) {
      console.error("Failed to fetch liked plots:", err);
    }
  };

  const fetchBookmarkedPlots = async () => {
    try {
      const res = await axios.get(`${backendUrl}/interaction/bookmarked`, {
        params: { userId },
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookmarkedPlotIds(new Set(res.data.map((p) => p.id)));
    } catch (err) {
      console.error("Failed to fetch bookmarked plots:", err);
    }
  };

  const handleFilterClick = async (plotTypeId) => {
    try {
      setLoading(true);
      const res = await axios.get(`${backendUrl}/plots/by-plot-type-id`, {
        params: { plotTypeId }
      });
      setFilteredPlots(res.data);
      await fetchImages(res.data);
      setSearchDone(false);
      setLoading(false);
    } catch (err) {
      console.error("Error filtering plots:", err);
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchKeyword.trim()) {
      toast.warning("Please enter a keyword");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(`${backendUrl}/plots/elastic/search`, {
        params: { keyword: searchKeyword },
        headers: { Authorization: `Bearer ${token}` }
      });
      setFilteredPlots(res.data);
      await fetchImages(res.data);
      setSearchDone(true);
      setLoading(false);
    } catch (err) {
      console.error("Search error:", err);
      toast.error("Search failed. Try again.");
      setLoading(false);
    }
  };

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
      console.error("Like toggle error:", err);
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
      console.error("Bookmark toggle error:", err);
    }
  };

  return (
    <>
      <Header />

      <Container className="py-5">
        <div className="text-center mb-4">
          <h5 className="mb-3">What are you looking for??</h5>

          <InputGroup className="w-50 mx-auto shadow-sm mb-3">
            <Input
              placeholder="Search..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
            <InputGroupText
              onClick={handleSearch}
              style={{ cursor: "pointer" }}
            >
              <FaSearch />
            </InputGroupText>
          </InputGroup>

          {searchDone && (
            <Button
              color="info"
              className="mb-3"
              onClick={() => navigate("/filter", { state: { keyword: searchKeyword } })}
            >
              <FaFilter className="me-2" /> Open Filter
            </Button>
          )}

          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Button
              color={selectedFilter === null ? "primary" : "light"}
              onClick={async () => {
                try {
                  setLoading(true);
                  setSelectedFilter(null);
                  const resPlots = await axios.get(`${backendUrl}/plots/allPlots`);
                  setFilteredPlots(resPlots.data);
                  await fetchImages(resPlots.data);
                  setSearchDone(false);
                  setLoading(false);
                } catch (err) {
                  console.error("Error fetching all plots:", err);
                  setLoading(false);
                }
              }}
              className="shadow-sm px-4"
            >
              All
            </Button>

            {plotTypes.slice(0, 3).map((type) => (
              <Button
                key={type.id}
                color={selectedFilter === type.id ? "primary" : "light"}
                onClick={() => {
                  setSelectedFilter(type.id);
                  handleFilterClick(type.id);
                }}
                className="shadow-sm px-4"
              >
                {type.name}
              </Button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center mt-5">
            <Spinner color="primary" />
          </div>
        ) : (
          <Row className="mt-5 g-3">
            {filteredPlots.length === 0 ? (
              <div className="text-center">No plots found.</div>
            ) : (
              filteredPlots.map((plot) => (
                <Col md="4" lg="3" key={plot.id} className="d-flex">
                  <CardItem
                    plot={plot}
                    images={imagesMap[plot.id] || []}
                    liked={likedPlotIds.has(plot.id)}
                    bookmarked={bookmarkedPlotIds.has(plot.id)}
                    onLike={toggleLike}
                    onBookmark={toggleBookmark}
                    sliderSettings={commonSliderSettings}
                    showActions={true}
                  />
                </Col>
              ))
            )}
          </Row>
        )}
      </Container>
    </>
  );
};

export default HomePage;
