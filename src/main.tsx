import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import Portfolio from "./Portfolio";

function LegacyDesign() {
  const { search } = useLocation();
  return <Navigate replace to={"/figma" + search} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/work/:slug" element={<Portfolio />} />
        <Route path="/figma/nexora" element={<LegacyDesign />} />
        <Route path="*" element={<Portfolio />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
);
