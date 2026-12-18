import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { pageFor } from "./pages/registry";
import "./index.css";

const container = document.getElementById("root")!;

const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);

// If a page's code can't be downloaded (for example right after an update), open the page the normal way, once.
window.addEventListener("vite:preloadError", (event) => {
  const key = "page-reload";
  const last = Number(sessionStorage.getItem(key) ?? 0);
  if (Date.now() - last < 30_000) return;
  event.preventDefault();
  sessionStorage.setItem(key, String(Date.now()));
  window.location.reload();
});

// Start downloading a page as soon as someone points at or touches a link to it.
const preloadLink = (event: Event) => {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (link && link.origin === window.location.origin) pageFor(link.pathname).preload().catch(() => {});
};
for (const type of ["pointerover", "touchstart", "focusin"]) {
  document.addEventListener(type, preloadLink, { passive: true });
}

pageFor(window.location.pathname)
  .preload()
  .then(() => {
    if (container.hasChildNodes()) {
      hydrateRoot(container, app);
    } else {
      createRoot(container).render(app);
    }
  })
  // The prerendered page stays readable and its links still work.
  .catch((error) => console.error("Page code failed to load", error));
