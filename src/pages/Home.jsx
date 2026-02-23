import { Box, Container, Typography, Button, Stack } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Home() {
  const { state } = useContext(AppContext);

  return (
    <Box
      sx={(theme) => ({
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background:
          theme.palette.mode === "dark"
            ? "radial-gradient(circle at top left, #1e293b, #020617 65%)"
            : "radial-gradient(circle at top left, #eef2ff, #f8fafc 70%)",
        color: theme.palette.mode === "dark" ? "white" : "#0f172a",
        position: "relative",
        overflow: "hidden",
      })}
    >
      {/* Soft glow blobs */}
      <Box
        sx={(theme) => ({
          position: "absolute",
          width: 260,
          height: 260,
          background:
            theme.palette.mode === "dark" ? "#6366f1" : "#c7d2fe",
          filter: "blur(120px)",
          top: 80,
          left: 40,
          opacity: theme.palette.mode === "dark" ? 0.45 : 0.8,
        })}
      />

      <Box
        sx={(theme) => ({
          position: "absolute",
          width: 260,
          height: 260,
          background:
            theme.palette.mode === "dark" ? "#ec4899" : "#fbcfe8",
          filter: "blur(140px)",
          bottom: 40,
          right: 40,
          opacity: theme.palette.mode === "dark" ? 0.4 : 0.75,
        })}
      />

      <Container>
        <Stack spacing={3} maxWidth={700}>
          <Typography variant="h2" fontWeight={900} lineHeight={1.1}>
            Hi, I’m Prabhleen 👋
          </Typography>

          <Typography variant="h5" sx={{ opacity: 0.85 }}>
            AI Software Developer
          </Typography>

          <Typography sx={{ maxWidth: 560, opacity: 0.9 }}>
            I am a B.Tech student currently persuing Computer science engineering specializing in AI&ML. I also craft beautiful, high-performance web experiences using React,
            Material UI, and modern full-stack technologies. Passionate about creating innovative and user-friendly applications.
          </Typography>

          <Stack direction="row" spacing={2} mt={2}>
            <Button
              variant="contained"
              sx={(theme) => ({
                background:
                  theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, #6366f1, #ec4899)"
                    : "linear-gradient(135deg, #4f46e5, #6366f1)",
                px: 3,
                py: 1.2,
                fontWeight: 700,
                color: "white",
                boxShadow:
                  theme.palette.mode === "dark"
                    ? "0 10px 30px rgba(99,102,241,0.4)"
                    : "0 8px 24px rgba(79,70,229,0.3)",
                "&:hover": {
                  transform: "translateY(-1px)",
                },
              })}
            >
              View Projects
            </Button>

            <Button
              variant="outlined"
              sx={(theme) => ({
                color: theme.palette.mode === "dark" ? "white" : "#1e293b",
                borderColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.4)"
                    : "rgba(30,41,59,0.3)",
                px: 3,
                py: 1.2,
                "&:hover": {
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(255,255,255,0.05)"
                      : "rgba(30,41,59,0.05)",
                },
              })}
            >
              Contact Me
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}