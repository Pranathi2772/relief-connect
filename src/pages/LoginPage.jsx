import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  Stack,
} from "@mui/material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { users, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState({ type: "", text: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage({ type: "", text: "" });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.username.trim() || !form.password.trim()) {
      setMessage({ type: "error", text: "Username and password are required." });
      return;
    }

    const result = login(form.username.trim(), form.password.trim());

    if (!result.success) {
      setMessage({ type: "error", text: result.message });
      return;
    }

    // find user to know their role
    const user = users.find((u) => u.username === form.username.trim());
    const role = user?.role;

    if (role === "admin") navigate("/admin");
    else if (role === "donor") navigate("/donor");
    else if (role === "recipient") navigate("/recipient");
    else if (role === "logistics") navigate("/logistics");
    else navigate("/"); // fallback

    setMessage({ type: "success", text: "Login successful." });
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* big page heading */}
      <Typography variant="h4" sx={{ mb: 1, fontWeight: "bold" }} align="center">
        Emergency Donation Platform
      </Typography>
      <Typography
        variant="subtitle1"
        color="text.secondary"
        sx={{ mb: 3 }}
        align="center"
      >
        Coordinate donations of food, clothing & essentials during disasters.
      </Typography>

      {/* login card */}
      <Paper sx={{ maxWidth: 420, width: "100%" }}>
        <Typography
          variant="h5"
          align="center"
          sx={{ mb: 1, fontWeight: "bold" }}
        >
          ReliefConnect
        </Typography>
        <Typography
          variant="body2"
          align="center"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Login to manage donations and deliveries.
        </Typography>

        {message.text && (
          <Alert severity={message.type} sx={{ mb: 2 }}>
            {message.text}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 1.5, mb: 1 }}
          >
            Login
          </Button>
        </Box>

        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 1, mb: 1 }}
        >
          New user?{" "}
          <Link component={RouterLink} to="/register">
            Register here
          </Link>
        </Typography>

        <Stack sx={{ mt: 1 }} spacing={0.5}>
          <Typography variant="caption" color="text.secondary">
            Demo accounts:
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Admin: <b>admin / admin123</b>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Donor: <b>donor / donor123</b>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Recipient: <b>recipient / rec123</b>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Logistics: <b>logistics / log123</b>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}

export default LoginPage;
