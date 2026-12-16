import { Link } from "react-router-dom";
import "./FigmaSection.css";

const figmaBannerUrl =
  "https://res.cloudinary.com/db7i9febj/image/upload/v1797456636/figam_banner_qyt58x.png";

export function FigmaSection() {
  return (
    <section className="figma-section" id="figma" aria-labelledby="figma-title">
      <img
        className="figma-banner"
        src={figmaBannerUrl}
        alt=""
        width={1344}
        height={756}
        loading="lazy"
        decoding="async"
      />
      <div>
        <span className="eyebrow">Design & prototyping</span>
        <h2 id="figma-title">Ux / Ui design</h2>
      </div>
      <Link className="button primary" to="/figma">
        Figma
      </Link>
    </section>
  );
}
