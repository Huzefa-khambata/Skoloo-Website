import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/baloo-2";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "./index.css";
import "./motion.css";
import { canMove } from "./motion";

/** Shows one page of the website. Each page has its own html file. */
export const start = (page) => {
  // motion.css only works under this class, so nothing is hidden when movement is off
  if (canMove) document.documentElement.classList.add("anim");
  createRoot(document.getElementById("root")).render(<StrictMode>{page}</StrictMode>);
};
