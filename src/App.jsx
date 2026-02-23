import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import { getTheme } from "./theme";

import TopNavbar from "./components/TopNavbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Degree from "./pages/Degree";
import Skills from "./pages/Skills";
import ProjectAndResearchPaper from "./pages/ProjectAndResearchPaper";

export default function App() {
  const { state } = useContext(AppContext);

  return (
    <ThemeProvider theme={getTheme(state.ui.darkMode)}>
      <CssBaseline />
      <BrowserRouter>
        <TopNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/degree" element={<Degree />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/pprp" element={<ProjectAndResearchPaper />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}