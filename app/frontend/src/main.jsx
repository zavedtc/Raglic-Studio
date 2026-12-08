import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/geist";
import "@fontsource-variable/bricolage-grotesque";
// Shared styles load before App's components so each screen's own stylesheet
// (src/styles/*.css) comes later in the cascade and can refine the shared classes
import "./App.css";
import App from "./App";
// Raglic finish: loads after every screen stylesheet so it can re-tune tokens and the shell
import "./styles/raglic.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
