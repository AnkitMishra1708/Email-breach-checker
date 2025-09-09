import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Email from "./pages/Email.jsx";
import About from "./pages/About.jsx";
import Password from "./pages/Password.jsx";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/check-email" element={<Email />} />
          <Route path="/password-checker" element={<Password />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
