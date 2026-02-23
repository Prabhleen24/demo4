import { Container, Chip, Typography, Stack, Paper } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Skills() {
  const { state } = useContext(AppContext);

  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h4" mb={3}>Skills</Typography>

      <Paper sx={{ p: 3 }}>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {state.skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              color="primary"
              sx={{ mb: 1 }}
            />
          ))}
        </Stack>
      </Paper>

      <Typography mt={3} color="text.secondary">
        I’m continuously learning new technologies and improving my 
        problem-solving skills through real-world projects and research.
      </Typography>
    </Container>
  );
}