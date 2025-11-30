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
    mt: 1,
    mr: 1,
    bgcolor:
      status === "Delivered"
        ? "success.main"
        : status === "Assigned to Logistics" ||
          status === "Out for Delivery" ||
          status.startsWith("Requested by")
        ? "warning.main"
        : "error.main",
    color: "common.white",
  };
}

function AdminDashboard() {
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

  function handleAssignToLogistics(requestId) {
    const updated = requests.map((r) =>
      r.id === requestId
        ? {
            ...r,
            status: "Assigned to Logistics",
            logistics: "Logistics Team",
          }
        : r
    );
    setRequests(updated);
    setMessage({ type: "success", text: "Request assigned to Logistics." });
  }

  const totalDonations = donations.length;
  const totalRequests = requests.length;
  const assignedCount = requests.filter(
    (r) => r.status === "Assigned to Logistics"
  ).length;
  const deliveredCount = requests.filter(
    (r) => r.status === "Delivered"
  ).length;

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      {/* header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <div>
          <Typography variant="h5" gutterBottom>
            Admin Dashboard
          </Typography>
          <Typography variant="body1">
            Welcome, {currentUser?.name}. Monitor all activity and assign
            logistics.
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

      {/* overview stats */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(4, 1fr)" },
          gap: 2,
          mb: 4,
        }}
      >
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Total Donations
          </Typography>
          <Typography variant="h5">{totalDonations}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Total Requests
          </Typography>
          <Typography variant="h5">{totalRequests}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Assigned to Logistics
          </Typography>
          <Typography variant="h5">{assignedCount}</Typography>
        </Paper>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            Delivered
          </Typography>
          <Typography variant="h5">{deliveredCount}</Typography>
        </Paper>
      </Box>

      {/* ALL donations */}
      <Typography variant="h6" gutterBottom>
        All Donations
      </Typography>

      {donations.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No donations recorded yet.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mb: 4 }}>
        {donations.map((d) => (
          <Paper key={d.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {d.category} – {d.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Donor: {d.donorName} • Location: {d.location}
            </Typography>
            {d.notes && (
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                Notes: {d.notes}
              </Typography>
            )}
            <Chip label={d.status} size="small" sx={statusChipSx(d.status)} />
          </Paper>
        ))}
      </Stack>

      {/* ALL requests + assign */}
      <Typography variant="h6" gutterBottom>
        Recipient Requests (Assign to Logistics)
      </Typography>

      {requests.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No requests yet.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mt: 1 }}>
        {requests.map((r) => (
          <Paper key={r.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {r.category} – {r.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Recipient: {r.recipientName} • Location: {r.location}
            </Typography>
            <Box sx={{ mt: 1, mb: 1 }}>
              <Chip
                label={r.status}
                size="small"
                sx={statusChipSx(r.status)}
              />
              {r.logistics && (
                <Chip
                  label={`Logistics: ${r.logistics}`}
                  size="small"
                  variant="outlined"
                  sx={{ ml: 1 }}
                />
              )}
            </Box>

            {r.status === "Requested" && (
              <Button
                variant="contained"
                size="small"
                onClick={() => handleAssignToLogistics(r.id)}
              >
                Assign to Logistics Team
              </Button>
            )}
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}

export default AdminDashboard;
