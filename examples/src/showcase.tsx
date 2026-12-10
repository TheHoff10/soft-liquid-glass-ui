import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./app.css";
import { createRoot } from "react-dom/client";
import FeelShowcase from "@demo/feel-showcase-page";

createRoot(document.getElementById("root")!).render(<FeelShowcase />);
