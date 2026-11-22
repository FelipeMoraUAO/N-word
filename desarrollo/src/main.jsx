import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import SurprisePage from "./components/SurprisePage";
import "./styles/global.css";
import "./styles/board.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {window.location.pathname.endsWith("/sorpresa.html") ? <SurprisePage /> : <App />}
  </React.StrictMode>,
);
