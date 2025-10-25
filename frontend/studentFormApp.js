import React from "react";
import HomePage from "./pages/HomePage"; // your student form page
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function StudentFormApp() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default StudentFormApp;
