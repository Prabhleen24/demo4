import { Container, Typography, Card, CardContent, Stack } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function About() {
  const { state } = useContext(AppContext);

  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h4" mb={3}>About Me</Typography>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6">Who I Am</Typography>
            <Typography mt={1}>
              I'm Prabhleen, a passionate AI Software Developer and B.Tech student specializing in AI&ML. I love building innovative applications that leverage AI technologies to solve real-world problems. With a strong foundation in software engineering and a keen interest in machine learning, I’m dedicated to creating impactful solutions that make a difference.
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6">What I Do</Typography>
            <Typography mt={1}>
              I specialize in building AI&ML models and scalable frontend applications, 
              REST APIs, and full-stack systems. I want to create something innovative and impactful using AI technologies. To show what AI can do, I’m passionate about learning new technologies and improving my problem-solving skills through real-world projects and research.
            </Typography>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}