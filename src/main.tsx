import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing application root element");
}

createRoot(root).render(<App />);
