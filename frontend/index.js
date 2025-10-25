import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import StudentFormApp from "./studentFormApp"; // use new name

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <StudentFormApp />
  </React.StrictMode>
);

