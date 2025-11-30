import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",          // nicer blue for buttons
    },
    error: {
      main: "#d32f2f",
    },
    success: {
      main: "#2e7d32",
    },
    warning: {
      main: "#ed6c02",
    },
  },

  shape: {
    borderRadius: 10,           // softer rounding everywhere
  },

  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.05)", // soft shadow
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",      // normal text (not uppercase)
          borderRadius: "8px",
          padding: "8px 20px",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          marginBottom: "16px",       // spacing between form fields
        },
      },
    },
  },
});

export default theme;
