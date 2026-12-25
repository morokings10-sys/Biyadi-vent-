import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { siteConfig } from "./config/site";

// Applique les couleurs du fichier de configuration
const root = document.documentElement.style;
for (const [k, v] of Object.entries(siteConfig.colors)) root.setProperty(`--color-${k}`, v);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
