import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Platform from "@/pages/Platform";
import Function from "@/pages/Function";
import FlowPage from "@/pages/FlowPage";
import WorksPage from "@/pages/WorksPage";
import AboutPage from "@/pages/AboutPage";
import AuthGuideAssistant from "@/components/AuthGuideAssistant";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/platform" element={<Platform />} />
        <Route path="/function" element={<Function />} />
        <Route path="/flow" element={<FlowPage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <AuthGuideAssistant />
    </Router>
  );
}
