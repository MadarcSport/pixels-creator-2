import type { KeyboardEvent } from "react";
import { useState } from "react";
import "./PbrMatCarousel.css";

type CarouselImage = {
  src: string;
  title: string;
};

const pbrImages: CarouselImage[] = [
  {
    src: "/pictures_carousel/albedoMapCarrousel.png",
    title: "Albedo Map",
  },
  {
    src: "/pictures_carousel/normalMapCarrousel.png",
    title: "Normal Map",
  },
  {
    src: "/pictures_carousel/RoughnessMapCarrousel.png",
    title: "Roughness Map",
  },
  {
    src: "/pictures_carousel/metalnessMapCarrousel.png",
    title: "Metalness Map",
  },
];

export function PbrMatCarousel({fr=false}: {fr?:boolean}) {
  const label = (item:CarouselImage) => fr ? ["Albédo","Normales","Rugosité","Métallicité"][pbrImages.indexOf(item)] : item.title;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = pbrImages[activeIndex];

  const getRelativeOffset = (targetIndex: number) => {
    const total = pbrImages.length;
    const half = Math.floor(total / 2);
    let offset = targetIndex - activeIndex;

    if (offset > half) {
      offset -= total;
    }

    if (offset < -half) {
      offset += total;
    }

    return offset;
  };

  const goPrevious = () => {
    setActiveIndex((previous) =>
      previous === 0 ? pbrImages.length - 1 : previous - 1,
    );
  };

  const goNext = () => {
    setActiveIndex((previous) =>
      previous === pbrImages.length - 1 ? 0 : previous + 1,
    );
  };

  const onStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section className="pbr-carousel" aria-label={fr ? "Textures PBR" : "PBR texture maps showcase"}>
      <div
        className="pbr-carousel-stage"
        tabIndex={0}
        onKeyDown={onStageKeyDown}
        aria-label={fr ? "Textures · Utilisez les flèches gauche et droite." : "Texture map carousel. Use left and right arrow keys to navigate."}
      >
        {pbrImages.map((image, index) => {
          const offset = getRelativeOffset(index);
          const absoluteOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isSide = absoluteOffset === 1;
          const isFar = absoluteOffset > 1;
          const slideClassName = [
            "pbr-carousel-slide",
            isActive ? "is-active" : "",
            isSide ? "is-side" : "",
            isFar ? "is-far" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={image.src}
              type="button"
              className={slideClassName}
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 52}%) scale(${isActive ? 1.14 : isSide ? 0.68 : 0.5})`,
                opacity: isActive ? 1 : isSide ? 0.52 : 0,
                filter: `blur(${isActive ? 0 : isSide ? 0.7 : 2.2}px)`,
                zIndex: isActive ? 30 : isSide ? 20 : 10,
                pointerEvents: isFar ? "none" : "auto",
              }}
              onClick={() => setActiveIndex(index)}
              aria-label={(fr ? "Afficher " : "Show ") + label(image)}
              tabIndex={isFar ? -1 : 0}
              aria-hidden={isFar}
            >
              <img src={image.src} alt={label(image)} loading="lazy" />
            </button>
          );
        })}

        <button
          type="button"
          className="pbr-carousel-arrow pbr-carousel-arrow--left"
          onClick={goPrevious}
          aria-label={fr ? "Texture précédente" : "Show previous map"}
        >
          {"<"}
        </button>
        <button
          type="button"
          className="pbr-carousel-arrow pbr-carousel-arrow--right"
          onClick={goNext}
          aria-label={fr ? "Texture suivante" : "Show next map"}
        >
          {">"}
        </button>
      </div>

      <div className="pbr-carousel-meta" aria-live="polite" aria-atomic="true">
        <p className="pbr-carousel-title">{label(activeImage)}</p>
      </div>
    </section>
  );
}
