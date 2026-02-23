import { AppBar, Toolbar, Button, Switch, Typography, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function TopNavbar() {
  const { state, dispatch } = useContext(AppContext);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(12px)",
        background: "rgba(15, 23, 42, 0.75)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ display: "flex", gap: 2 }}>
        <Typography fontWeight={800} letterSpacing={1}>
          My Portfolio
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {["/", "/about", "/degree", "/skills", "/pprp"].map((path, i) => (
          <Button
            key={path}
            color="inherit"
            component={Link}
            to={path}
            sx={{
              textTransform: "none",
              fontWeight: 500,
              opacity: 0.85,
              "&:hover": { opacity: 1 },
            }}
          >
            {["Home", "About", "Degree", "Skills", "P&RP"][i]}
          </Button>
        ))}

        <Switch
          checked={state.ui.darkMode}
          onChange={() => dispatch({ type: "TOGGLE_THEME" })}
        />
      </Toolbar>
    </AppBar>
  );
}