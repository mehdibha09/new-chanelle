import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// A runtime error used to leave a dead page with a play button that did nothing.
// Surface it instead of failing silently.
function report(message: string) {
  let bar = document.getElementById("film-error");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "film-error";
    bar.setAttribute("dir", "rtl");
    bar.style.cssText =
      "position:fixed;inset-inline:0;bottom:0;z-index:9999;background:#ff5144;color:#fff;" +
      "font:600 13px/1.6 Arial;padding:10px 14px;text-align:center";
    document.body.appendChild(bar);
  }
  bar.textContent = "خطأ في التشغيل: " + message;
}
window.addEventListener("error", (e) => report(e.message));
window.addEventListener("unhandledrejection", (e) => {
  const r = e.reason;
  report(String((r && r.message) || r));
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
