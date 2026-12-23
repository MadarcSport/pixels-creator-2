import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import "./App.css";
import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";
import Portfolio from "./Portfolio";
const EcommercePage = lazy(() => import("./components/EcommercePage.tsx").then(m => ({ default: m.EcommercePage })));
const FigmaPage = lazy(() => import("./components/FigmaPage.tsx").then(m => ({ default: m.FigmaPage })));
const ThreeJsPage = lazy(() => import("./components/ThreeJsPage.tsx").then(m => ({ default: m.ThreeJsPage })));
const StackRoadmapPage = lazy(() => import("./components/roadMap/StackRoadmapPage.tsx").then(m => ({ default: m.StackRoadmapPage })));

const Lab = lazy(() => import("./App"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<p role="status" style={{color:"white", padding:"2rem"}}>Pixels Creator…</p>}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/work/:slug" element={<Portfolio />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/figma/nexora" element={<Navigate replace to="/figma" />} />
        <Route path="*" element={<Portfolio />} />
        <Route path="/ecommerce" element={<EcommercePage />} />
        <Route path="/figma" element={<FigmaPage />} />
        <Route path="/threejs" element={<ThreeJsPage />} />
        <Route path="/my-stack" element={<StackRoadmapPage />} />
      </Routes>
      </Suspense>
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
);
