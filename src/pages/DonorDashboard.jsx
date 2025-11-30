import React, { useState } from "react";
import {
  Paper,
  Typography,
  Button,
  Box,
  TextField,
  MenuItem,
  Alert,
  Stack,
  Chip,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const categories = ["Food", "Clothing", "Medicines", "Blankets", "Hygiene Kits"];

function statusChipSx(status) {
  return {
    mt: 0.5,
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

function DonorDashboard() {
  const { currentUser, logout, donations, setDonations } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    category: "",
    quantity: "",
    location: "",
    notes: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage({ type: "", text: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.category || !form.quantity || !form.location) {
      setMessage({
        type: "error",
        text: "Category, quantity and location are required.",
      });
      return;
    }

    if (+form.quantity <= 0) {
      setMessage({ type: "error", text: "Quantity must be greater than 0." });
      return;
    }

    const newDonation = {
      id: Date.now(),
      donorName: currentUser?.name || "Anonymous Donor",
      category: form.category,
      quantity: Number(form.quantity),
      location: form.location,
      notes: form.notes,
      status: "Pending matching with a recipient",
      createdAt: new Date().toISOString(),
    };

    setDonations([newDonation, ...donations]);
    setForm({ category: "", quantity: "", location: "", notes: "" });
    setMessage({ type: "success", text: "Thank you! Donation recorded." });
  }

  const myDonations = donations.filter(
    (d) => d.donorName === (currentUser?.name || "Anonymous Donor")
  );

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <div>
          <Typography variant="h5" gutterBottom>
            Donor Dashboard
          </Typography>
          <Typography variant="body1">
            Hi {currentUser?.name}, offer items to people in need.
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

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ mb: 3, display: "grid", gap: 2 }}
      >
        <Typography variant="h6">Offer a Donation</Typography>

        <TextField
          select
          label="Item Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          {categories.map((c) => (
            <MenuItem key={c} value={c}>
              {c}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Quantity"
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
          required
        />

        <TextField
          label="Pickup Location (Area/City)"
          name="location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <TextField
          label="Notes (optional)"
          name="notes"
          multiline
          minRows={2}
          value={form.notes}
          onChange={handleChange}
        />

        <Button type="submit" variant="contained" color="primary">
          Confirm Donation
        </Button>
      </Box>

      <Typography variant="h6" gutterBottom>
        Your Donations
      </Typography>

      {myDonations.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          You haven&apos;t offered any donations yet.
        </Typography>
      )}

      <Stack spacing={2} sx={{ mt: 1 }}>
        {myDonations.map((d) => (
          <Paper key={d.id} sx={{ p: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {d.category} – {d.quantity}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Location: {d.location}
            </Typography>
            {d.notes && (
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                {d.notes}
              </Typography>
            )}
            <Chip label={d.status} size="small" sx={statusChipSx(d.status)} />
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}

export default DonorDashboard;
