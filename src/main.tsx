import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { LocalizationProvider } from "./contexts/LocalizationContext";

createRoot(document.getElementById("root")!).render(
  <LocalizationProvider>
    <App />
  </LocalizationProvider>
);
