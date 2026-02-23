import { Container, Typography, Card, CardContent, Grid, Button } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function ProjectAndResearchPaper() {
  const { state } = useContext(AppContext);

  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h4" mb={3}>
        Projects & Research Papers
      </Typography>

      <Grid container spacing={2}>
        {state.projects.map((p) => (
          <Grid item xs={12} md={6} key={p.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">Smart agriculture monitoring system</Typography>
                <Typography mt={1}>Using Ardinuo, sensors, and IoT for real-time monitoring of soil moisture and temperature.</Typography>
                <Button sx={{ mt: 2 }} variant="outlined">
                  View Project
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {state.researchPapers.map((r) => (
          <Grid item xs={12} md={6} key={r.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{r.title}</Typography>
                <Typography mt={1}>Published in {r.journal}</Typography>
                <Button sx={{ mt: 2 }} variant="outlined">
                  Read Paper
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}