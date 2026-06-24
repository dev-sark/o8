import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Admin from "./admin/Admin";
import { MediaProvider } from "./lib/media";
import "./index.css";

// Tiny path-based router: /admin → owner panel, everything else → the site.
const isAdmin = window.location.pathname.replace(/\/+$/, "") === "/admin";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isAdmin ? (
      <Admin />
    ) : (
      <MediaProvider>
        <App />
      </MediaProvider>
    )}
  </React.StrictMode>
);
