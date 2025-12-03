// Dependencias
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Componente principal
import App from "./App.jsx";

// CSS general
import "./css/general.css";

// Renderizado raíz
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
