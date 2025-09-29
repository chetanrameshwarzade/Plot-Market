// components/RejectPlotReason.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, CardBody, CardTitle, Input, Button, FormGroup, Label } from "reactstrap";
import axios from "axios";

const RejectPlotReason = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reason, setReason] = useState("");

  const handleSubmit = () => {
    const token = localStorage.getItem("token");
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    if (!reason.trim()) {
      alert("Rejection reason cannot be empty.");
      return;
    }

    axios
      .put(
        `${backendUrl}/admin/plot/status`,
        {
          plotId: id,
          status: "DISABLED",
          reason: reason
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Plot rejected with reason.");
        navigate("/admin-dashboard/plots");
      })
      .catch((error) => {
        alert("Error rejecting plot.");
        console.error(error);
      });
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "600px" }}>
      <Card className="shadow-sm p-4">
        <CardTitle tag="h5">Reject Plot - Provide Reason</CardTitle>
        <CardBody>
          <FormGroup>
            <Label for="reason">Rejection Reason</Label>
            <Input
              id="reason"
              type="textarea"
              value={reason}
              rows="5"
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason for rejection..."
            />
          </FormGroup>
          <Button color="danger" onClick={handleSubmit}>
            Submit Rejection
          </Button>
        </CardBody>
      </Card>
    </Container>
  );
};

export default RejectPlotReason;
