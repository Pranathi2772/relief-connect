import React, { useState } from "react";
import {
  Paper,
  Typography,
  Button,
  Box,
  Alert,
  Stack,
  Chip,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function statusChipSx(status) {
  return {
    mr: 1,
    bgcolor:
      status === "Delivered"
        ? "success.main"
        : status === "Assigned to Logistics" || status === "Out for Delivery"
        ? "warning.main"
        : "error.main",
    color: "common.white",
  };
}

function LogisticsDashboard() {
  const {
    currentUser,
    logout,
    donations,
    requests,
    setRequests,
  } = useAuth();
  const navigate = useNavigate();

  const [message, setMessage] = useState({ type: "", text: "" });

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function updateRequestStatus(reqId, nextStatus) {
    const updated = requests.map((r) =>
      r.id === reqId
        ? { ...r, status: nextStatus, logistics: currentUser?.name }
        : r
    );
    setRequests(updated);
    setMessage({
      type: "success",
      text: `Status updated to "${nextStatus}".`,
    });
  }

  function handleOutForDelivery(reqId) {
    updateRequestStatus(reqId, "Out for Delivery");
  }

  function handleDelivered(reqId) {
    updateRequestStatus(reqId, "Delivered");
  }

  const enrichedRequests = requests.map((r) => {
    const donation = donations.find((d) => d.id === r.donationId);
    return { ...r, donation };
  });

  const activeRequests = enrichedRequests.filter(
    (r) =>
      r.status === "Assigned to Logistics" || r.status === "Out for Delivery"
  );
  const completedRequests = enrichedRequests.filter(
    (r) => r.status === "Delivered"
  );

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <div>
          <Typography variant="h5" gutterBottom>
            Logistics Coordinator Dashboard
          </Typography>
          <Typography variant="body1">
            Hi {currentUser?.name}, manage pickups and deliveries here.
          </Typography>
        </div>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Box>

      {message.text && (
        <Alert severity={message.type} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      {/* Active */}
      <Typography variant="h6" gutterBottom>
        Active Delivery Requests
      </Typography>

      {activeRequests.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No active assigned requests right now.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mb: 3 }}>
        {activeRequests.map((r) => (
          <Paper key={r.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {r.category} – {r.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Recipient: {r.recipientName} • Location: {r.location}
            </Typography>

            <Box sx={{ mt: 1, mb: 1 }}>
              <Chip label={r.status} size="small" sx={statusChipSx(r.status)} />
              {r.logistics && (
                <Chip
                  label={`Assigned to: ${r.logistics}`}
                  size="small"
                  variant="outlined"
                />
              )}
            </Box>

            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              {r.status === "Assigned to Logistics" && (
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleOutForDelivery(r.id)}
                >
                  Mark Out for Delivery
                </Button>
              )}

              {r.status === "Out for Delivery" && (
                <Button
                  variant="contained"
                  size="small"
                  color="success"
                  onClick={() => handleDelivered(r.id)}
                >
                  Mark Delivered
                </Button>
              )}
            </Stack>
          </Paper>
        ))}
      </Stack>

      {/* Completed */}
      <Typography variant="h6" gutterBottom>
        Completed Deliveries
      </Typography>

      {completedRequests.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No completed deliveries yet.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mt: 1 }}>
        {completedRequests.map((r) => (
          <Paper key={r.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {r.category} – {r.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Recipient: {r.recipientName} • Location: {r.location}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Delivered by: {r.logistics || "Logistics Team"}
            </Typography>
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}

export default LogisticsDashboard;
