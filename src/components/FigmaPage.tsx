import { useEffect } from "react";
import { Link } from "react-router-dom";
import { brandLogoUrl } from "../data/branding";
import "./FigmaSection.css";

const figmaProjects = [
  {
    id: "quantum-pulse",
    title: "Quantum Pulse",
    category: "Mobile homepage design",
    description:
      "A mobile homepage concept for exploring quantum computing companies and previewing featured stocks.",
    liveUrl: "https://www.quantum-sector.com/",
    designUrl:
      "https://www.figma.com/design/FKTSHAMmZzoj1614NKLwui/Quantum-Pulse-%E2%80%94-Homepage?node-id=0-1&t=GTeAg7sMOV8lzaxj-1",
    mockup: {
      src: "https://res.cloudinary.com/db7i9febj/image/upload/v1797457448/quantumFigma_rjbysz.png",
      alt: "Phone mockup showing the Quantum Computing homepage and a featured stock card",
      width: 1417,
      height: 1063,
    },
  },
  {
    id: "pulsius-store",
    title: "Pulsius Store",
    category: "Mobile storefront design",
    description:
      "A mobile storefront concept for Pulsius beverages, pairing a bold campaign with colorful product imagery.",
    liveUrl: "https://pulsiusstore.vercel.app/",
    designUrl:
      "https://www.figma.com/design/FTML7YoDg4CgpHYQZLmiUi/Pulsius-Store?t=lam6jga74lAxsX3l-1",
    mockup: {
      src: "https://res.cloudinary.com/db7i9febj/image/upload/v1797457692/pulsiusFigma_wxqibd.png",
      alt: "Phone mockup showing the Pulsius storefront with a Reboot Yourself banner and a featured beverage",
      width: 1417,
      height: 1063,
    },
  },
];

export function FigmaPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Figma Projects | Pixels-Creator";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="app figma-page">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Portfolio home">
          <img className="brand-logo" src={brandLogoUrl} alt="" />
          Pixels-Creator
        </Link>
        <a className="button secondary" href="/#figma">
          Back to portfolio
        </a>
      </nav>
      <main className="figma-copy">
        <span className="eyebrow">Design & prototyping</span>
        <h1>Figma projects.</h1>
        {figmaProjects.map((project) => (
          <article
            key={project.id}
            className="figma-project"
            aria-labelledby={`${project.id}-title`}
          >
            <img className="figma-banner" {...project.mockup} decoding="async" />
            <div className="figma-project-copy">
              <span className="eyebrow">{project.category}</span>
              <h2 id={`${project.id}-title`}>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-actions">
                <a
                  className="button primary"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live website for ${project.title} (new tab)`}
                >
                  Live website <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="button project-icon-button figma-button"
                  href={project.designUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in Figma (new tab)`}
                  title="Open in Figma"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path fill="#f24e1e" d="M12 0H8a4 4 0 0 0 0 8h4Z" />
                    <path fill="#ff7262" d="M12 0h4a4 4 0 0 1 0 8h-4Z" />
                    <path fill="#a259ff" d="M12 8H8a4 4 0 0 0 0 8h4Z" />
                    <circle fill="#1abcfe" cx="16" cy="12" r="4" />
                    <path fill="#0acf83" d="M12 16H8a4 4 0 1 0 4 4Z" />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}
