import React, { useEffect, useState } from "react";
import { Button, Table } from "reactstrap";
import { toast } from "react-toastify";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Compare = () => {
  const [comparePlots, setComparePlots] = useState([]);
  const navigate = useNavigate();
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = JSON.parse(localStorage.getItem("userId"));

    if (!token || !userId) {
      toast.warning("Please login to access comparison page", {
        position: "top-center",
        autoClose: 3000,
      });
      navigate("/login");
      return;
    }

    // ✅ Fetch comparison plots from backend
    fetch(`${backendUrl}/comparison/list?userId=${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch comparison data");
        return res.json();
      })
      .then((data) => {
        setComparePlots(data);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to load comparison plots");
      });
  }, [navigate]);

  // ✅ Remove plot from comparison using DELETE API
  const removePlot = (plotId) => {
    const userId = JSON.parse(localStorage.getItem("userId"));
    const token = localStorage.getItem("token");

    fetch(`${backendUrl}/comparison/remove?userId=${userId}&plotId=${plotId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) {
          const updated = comparePlots.filter((p) => p.plotId !== plotId);
          setComparePlots(updated);
          toast.info("Plot removed from comparison");
        } else {
          toast.error("Failed to remove plot from comparison");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Something went wrong");
      });
  };

  const handleAddMorePlots = () => {
    navigate("/liked-plots");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center text-success mb-4">Compare Plots</h2>

      {comparePlots.length === 0 ? (
        <p className="text-center">No plots selected for comparison.</p>
      ) : (
        <div className="table-responsive">
          <Table bordered hover className="text-center">
            <thead className="table-success">
              <tr>
                <th>Attribute</th>
                {comparePlots.map((plot, idx) => (
                  <th key={idx}>Plot {idx + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Size (sq.ft)</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>{plot.size}</td>
                ))}
              </tr>
              <tr>
                <th>Price (₹)</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>{plot.price?.toLocaleString()}</td>
                ))}
              </tr>
              <tr>
                <th>Type</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>{plot.plotTypeName}</td>
                ))}
              </tr>
              <tr>
                <th>Location</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>{plot.locationName}</td>
                ))}
              </tr>
              <tr>
                <th>City</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>{plot.city}</td>
                ))}
              </tr>
              <tr>
                <th>Actions</th>
                {comparePlots.map((plot) => (
                  <td key={plot.plotId}>
                    <Button
                      color="danger"
                      size="sm"
                      onClick={() => removePlot(plot.plotId)}
                    >
                      Remove
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </Table>
        </div>
      )}

      {comparePlots.length < 3 && (
        <div className="text-center mt-4">
          <Button color="primary" onClick={handleAddMorePlots}>
            <FaPlus className="me-2" />
            Add More Plots
          </Button>
        </div>
      )}
    </div>
  );
};

export default Compare;
