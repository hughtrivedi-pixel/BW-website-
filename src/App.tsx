import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { pageRoutes } from "./pages/registry";

// Page addresses live in src/pages/registry.ts.
export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Routes>
        {pageRoutes.map(({ path, page: Page, slug }) => (
          <Route key={path} path={path} element={<Page slug={slug} />} />
        ))}
      </Routes>
    </Suspense>
  </>
);

// v7_startTransition keeps the current page on screen while the next page's code loads.
const App = () => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
