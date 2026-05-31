import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./routes/index";
import Services from "./routes/services";
import About from "./routes/about";
import Blog from "./routes/blog";
import CaseStudies from "./routes/case-studies";
import Contact from "./routes/contact";
import GlobalReach from "./routes/global-reach";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/global-reach" element={<GlobalReach />} />
      </Routes>
    </BrowserRouter>
  );
}
