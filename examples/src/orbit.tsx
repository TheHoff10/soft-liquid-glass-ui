import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./app.css";
import { createRoot } from "react-dom/client";
import { App } from "./orbit-app";

createRoot(document.getElementById("root")!).render(<App />);
