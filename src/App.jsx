import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/Layout";
import  Home  from "./pages/Home";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
// import Portfolio from "./pages/Portfolio";
// import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} /> */}
        </Route>
      </Routes>
    </Router>
  );
}
