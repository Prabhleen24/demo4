import { Container, Typography, Card, CardContent, Stack } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Degree() {
  const { state } = useContext(AppContext);

  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h4" mb={3}>Education</Typography>

      <Stack spacing={2}>
        {state.degrees.map((deg) => (
          <Card key={deg.id}>
            <CardContent>
              <Typography variant="h6">B.Tech Computer Science</Typography>
              <Typography color="text.secondary">2023-2027</Typography>
              <Typography mt={1}>
                Focused on Artificial intelligence and Machine Learning, software engineering, data structures, 
                databases, and full-stack web development.
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}