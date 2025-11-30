import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  MenuItem,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roles = [
  { value: "donor", label: "Donor" },
  { value: "recipient", label: "Recipient" },
  { value: "logistics", label: "Logistics Coordinator" },
];

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "donor",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.username || !form.password) {
      setError("All fields are required.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const result = register(form);
    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess("Registration successful! You can now log in.");
  }

  return (
    <Paper elevation={3} sx={{ maxWidth: 480, mx: "auto", p: 4, mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
        Create Account
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Full Name"
          name="name"
          fullWidth
          margin="normal"
          value={form.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Username"
          name="username"
          fullWidth
          margin="normal"
          value={form.username}
          onChange={handleChange}
          required
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={handleChange}
          required
          helperText="Minimum 6 characters"
        />
        <TextField
          select
          label="Role"
          name="role"
          fullWidth
          margin="normal"
          value={form.role}
          onChange={handleChange}
        >
          {roles.map((r) => (
            <MenuItem key={r.value} value={r.value}>
              {r.label}
            </MenuItem>
          ))}
        </TextField>

        <Button
          type="submit"
          variant="contained"
          color="secondary"
          fullWidth
          sx={{ mt: 2, mb: 1 }}
        >
          Register
        </Button>

        <Typography variant="body2" align="center">
          Already have an account?{" "}
          <Link component="button" onClick={() => navigate("/login")}>
            Login
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
}

export default RegisterPage;
