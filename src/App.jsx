import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./sheets/Home";
import About from "./sheets/About";
import Services from "./sheets/Services";
import Team from "./sheets/Team";
import BlogDetails from "./sheets/BlogDetails";
import Contact from "./sheets/Contact";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;