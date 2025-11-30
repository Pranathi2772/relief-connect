import React from "react";
import { Typography, Box } from "@mui/material";

function NotFound() {
  return (
    <Box sx={{ mt: 6, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        404 - Page not found
      </Typography>
      <Typography color="text.secondary">
        The page you are looking for doesn&apos;t exist.
      </Typography>
    </Box>
  );
}

export default NotFound;
