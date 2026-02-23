import { createTheme } from "@mui/material/styles";

export const getTheme = (darkMode) =>
  createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: darkMode ? "#90caf9" : "#1e88e5",
      },
      secondary: {
        main: "#f50057",
      },
      background: {
        default: darkMode ? "#0f172a" : "#f4f6f8",
        paper: darkMode ? "#020617" : "#ffffff",
      },
    },
    typography: {
      fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
      h3: { fontWeight: 800 },
      h4: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      body1: { lineHeight: 1.7 },
    },
    shape: {
      borderRadius: 14,
    },
  });