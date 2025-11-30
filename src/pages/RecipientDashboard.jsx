import React from "react";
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
    mt: 0.5,
    bgcolor:
      status === "Delivered"
        ? "success.main"
        : status === "Assigned to Logistics" || status === "Out for Delivery"
        ? "warning.main"
        : "error.main",
    color: "common.white",
  };
}

function RecipientDashboard() {
  const {
    currentUser,
    logout,
    donations,
    setDonations,
    requests,
    setRequests,
  } = useAuth();
  const navigate = useNavigate();

  const [message, setMessage] = React.useState({ type: "", text: "" });

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function handleRequestDonation(donation) {
    const newRequest = {
      id: Date.now(),
      recipientName: currentUser?.name,
      donationId: donation.id,
      category: donation.category,
      quantity: donation.quantity,
      location: donation.location,
      notes: donation.notes,
      status: "Requested",
      createdAt: new Date().toISOString(),
    };

    setRequests([newRequest, ...requests]);

    const updatedDonations = donations.map((d) =>
      d.id === donation.id
        ? { ...d, status: `Requested by ${currentUser?.name}` }
        : d
    );
    setDonations(updatedDonations);

    setMessage({
      type: "success",
      text: "You requested this donation. Logistics will contact you soon.",
    });
  }

  const availableDonations = donations;
  const myRequests = requests.filter(
    (r) => r.recipientName === currentUser?.name
  );

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <div>
          <Typography variant="h5" gutterBottom>
            Recipient Dashboard
          </Typography>
          <Typography variant="body1">
            Hi {currentUser?.name}, browse available donations and request what
            you need.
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

      <Typography variant="h6" gutterBottom>
        Available Donations
      </Typography>

      {availableDonations.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No donations available right now.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mb: 3 }}>
        {availableDonations.map((d) => (
          <Paper key={d.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {d.category} – {d.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pickup Location: {d.location}
            </Typography>
            {d.notes && (
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                Donor notes: {d.notes}
              </Typography>
            )}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 0.5 }}
            >
              Status: {d.status}
            </Typography>
            <Button
              variant="contained"
              size="small"
              sx={{ mt: 1 }}
              onClick={() => handleRequestDonation(d)}
            >
              Request this donation
            </Button>
          </Paper>
        ))}
      </Stack>

      <Typography variant="h6" gutterBottom>
        Your Requests
      </Typography>

      {myRequests.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          You haven&apos;t requested any donations yet.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mt: 1 }}>
        {myRequests.map((r) => (
          <Paper key={r.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {r.category} – {r.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Location: {r.location}
            </Typography>
            <Chip label={r.status} size="small" sx={statusChipSx(r.status)} />
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}

export default RecipientDashboard;
