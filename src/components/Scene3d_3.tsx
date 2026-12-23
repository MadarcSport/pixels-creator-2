import { lazy, useState } from "react";
import { DeferredScene } from "./DeferredScene";
import { PbrMatCarousel } from "./PbrMatCarousel";
import type { ShowcaseMaterial } from "../materials/showcaseMaterials";
import "./Scene3d_3.css";

const Scene3d_3Canvas = lazy(() => import("./Scene3d_3Canvas"));

const materialOptions: {
  id: ShowcaseMaterial;
  label: string;
  description: string;
}[] = [
  {
    id: "copper",
    label: "Copper",
    description: "Warm brushed copper with fine grain and subtle oxidation.",
  },
  {
    id: "gold",
    label: "Gold",
    description:
      "Polished gold with delicate streaks and a warm metallic sheen.",
  },
  {
    id: "iron",
    label: "Iron",
    description:
      "Cool iron with layered grain, scratches, and varied roughness.",
  },
  {
    id: "ironBlack",
    label: "Black Iron",
    description:
      "Dark iron with fine metallic grain, pronounced scratches, and subtle reflections.",
  },
];

export function Scene3d_3({fr=false}: {fr?:boolean}) {
  const local = (option: typeof materialOptions[number]) =>
    fr ? ({copper:"Cuivre",gold:"Or",iron:"Fer",ironBlack:"Fer noir"})[option.id] : option.label;
  const [viewMode, setViewMode] = useState<"shaders" | "pbr">("shaders");
  const [surface, setSurface] = useState<ShowcaseMaterial>("copper");
  const selectedMaterial = materialOptions.find(
    (option) => option.id === surface,
  )!;

  return (
    <section
      className="material-showcase"
      aria-labelledby="material-showcase-title"
    >
      <div className="section-heading">
        {/* <span className="eyebrow">Shader & surface studies</span> */}
        <div
          id="material-showcase-title"
          className="material-showcase-mode-toggle"
          role="tablist"
          aria-label={fr ? "Mode de présentation" : "Choose material showcase mode"}
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "shaders"}
            className="material-showcase-mode-button"
            onClick={() => setViewMode("shaders")}
          >
            Shaders
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "pbr"}
            className="material-showcase-mode-button"
            onClick={() => setViewMode("pbr")}
          >
            {fr ? "Textures PBR" : "PBR maps"}
          </button>
        </div>
        {/* <p>
          Exploring procedural grain, metallic reflections, and the details that
          bring a surface to life.
        </p> */}
      </div>

      <div
        className={`material-showcase-panel material-showcase-panel--${viewMode}`}
      >
        <div
          className={`material-showcase-view ${
            viewMode === "shaders"
              ? "material-showcase-view--active"
              : "material-showcase-view--inactive"
          }`}
          hidden={viewMode !== "shaders"}
        >
          <>
            <div
              className="material-showcase-canvas"
              role="img"
              aria-label={fr ? "Sphère interactive · "+local(selectedMaterial) : `${selectedMaterial.label} shader on an interactive 3D sphere. Drag to orbit; use the buttons below to change material.`}
            >
              {viewMode==="shaders" && <DeferredScene fr={fr}>
                <Scene3d_3Canvas surface={surface} />
              </DeferredScene>}
            </div>

            <div
              className="material-showcase-controls"
              role="group"
              aria-label={fr ? "Choisir une matière" : "Choose a surface material"}
            >
              {materialOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="material-showcase-button"
                  aria-pressed={surface === option.id}
                  onClick={() => setSurface(option.id)}
                >
                  <span
                    className={`material-showcase-swatch material-showcase-swatch--${option.id}`}
                    aria-hidden="true"
                  />
                  {local(option)}
                </button>
              ))}
            </div>
            <p className="material-showcase-hint">
              {fr ? "Faites glisser la sphère pour explorer les reflets. Choisissez une matière pour comparer." : "Drag to explore the reflections · Select a surface to compare"}
            </p>
          </>
        </div>

        <div
          className={`material-showcase-view ${
            viewMode === "pbr"
              ? "material-showcase-view--active"
              : "material-showcase-view--inactive"
          }`}
          hidden={viewMode !== "pbr"}
        >
          <PbrMatCarousel fr={fr}/>
        </div>
      </div>
    </section>
  );
}
