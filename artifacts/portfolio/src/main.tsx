import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "@fontsource/gelasio/400.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/700.css";
import "./giesalbon/giesalbon.css";

createRoot(document.getElementById("root")!).render(<App />);
