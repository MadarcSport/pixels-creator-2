import { brandLogoUrl } from "../data/branding";

export function Footer() {
  return (
    <footer className="site-footer" aria-label="Contact information">
      <div className="footer-inner">
        <a
          className="brand footer-brand"
          href="#top"
          aria-label="Portfolio home"
        >
          <img
            className="footer-logo"
            src={brandLogoUrl}
            alt=""
            loading="lazy"
          />
          Pixels-Creator
        </a>

        <address className="footer-contact">
          <a
            className="footer-contact-item"
            href="mailto:marctoubia2@gmail.com"
          >
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Email</span>
              marctoubia2@gmail.com
            </span>
          </a>
          <a className="footer-contact-item" href="tel:+33605813103">
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="2" width="12" height="20" rx="2" />
                <path d="M10 5h4M11 19h2" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Phone</span>
              06.05.81.31.03
            </span>
          </a>
          <div className="footer-contact-item">
            <span className="footer-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span>
              <span className="footer-contact-label">Location</span>France
            </span>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a
              className="footer-contact-item footer-social-link footer-social-link-malt"
              href="https://www.malt.fr/profile/marctoubia"
              target="_blank"
              rel="noreferrer"
              aria-label="Malt profile"
              title="Malt"
            >
              <span className="footer-icon footer-icon-malt">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 18V6l4.5 6L14 6v12" />
                  <path d="M14 12 19 6v12" />
                </svg>
              </span>
            </a>

            <a
              className="footer-contact-item footer-social-link footer-social-link-linkedin"
              href="https://www.linkedin.com/in/marc-toubia-48b63397"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <span className="footer-icon footer-icon-linkedin">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.4 8.8a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8ZM5.2 10h2.4v8H5.2zM9.2 10h2.3v1.1h.1c.3-.6 1.1-1.3 2.4-1.3 2.5 0 3 1.7 3 3.9v4.3h-2.4v-3.8c0-.9 0-2-1.2-2s-1.4 1-1.4 1.9v3.9H9.2z" />
                </svg>
              </span>
            </a>

            <a
              className="footer-contact-item footer-social-link footer-social-link-github"
              href="https://github.com/MadarcSport"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <span className="footer-icon footer-icon-github">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </span>
            </a>
          </div>
        </address>
      </div>
    </footer>
  );
}
