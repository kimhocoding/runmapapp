import React from "react";
import { createRoot } from "react-dom/client";
import RunMapApp from "./RunMapApp.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RunMapApp locale="ko" />
  </React.StrictMode>
);
