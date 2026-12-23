import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { cases } from "./cases";
import { brandLogoUrl } from "./data/branding";
import "./portfolio.css";

const cv = "/Marc-Toubia-Resume.pdf";
const mail = "marctoubia2@gmail.com";
const language = () => {
  const query = new URLSearchParams(location.search).get("lang");
  if (query === "fr" || query === "en") return query;
  try {
    const saved = sessionStorage.getItem("portfolio-language");
    if (saved === "fr" || saved === "en") return saved;
  } catch { /* Storage is optional. */ }
  return navigator.language.startsWith("fr") ? "fr" : "en";
};

function Artwork({ item, fr, eager = false }: {
  item: typeof cases[number], fr: boolean, eager?: boolean
}) {
  const [failed, setFailed] = useState(false);
  if (!item.image) return <div className="pc-flow" aria-hidden="true">
    <strong>AC Config</strong>
    <span>01　{fr ? "Client" : "Customer"}　✓</span>
    <span>02　{fr ? "Pièces" : "Rooms"}　✓</span>
    <span>03　{fr ? "Devis" : "Quote"}　↓ PDF</span>
  </div>;
  if (failed) return <strong className="pc-fallback">{item.name}</strong>;
  return <img alt="" loading={eager ? "eager" : "lazy"} decoding="async"
    src={item.image.replace("/upload/", "/upload/f_auto,q_auto,w_1080/")}
    onError={() => setFailed(true)} />;
}

export default function Portfolio() {
  const { pathname, hash, search } = useLocation();
  const { slug } = useParams();
  const lang = language();
  const fr = lang === "fr";
  const t = (a: string, b: string) => fr ? a : b;
  const [index, setIndex] = useState(2);
  const featured = cases[index];
  const project = cases.find(item => item.slug === slug);
  const home = pathname === "/";
  const missing = !project && !home;
  const intro = t("Je conçois des produits physiques et des applications web, du premier prototype à la mise sur le marché.", "I design physical products and build web applications, from the first prototype to launch.");
  const title = project?.name ?? (home ? "Product Builder & Creative Developer" : "404");
  const description = project?.[lang].summary ?? intro;
  const work = t("Projets", "Work");
  const about = t("Parcours", "About");
  const path = (id: string) => "/work/" + id + "?lang=" + lang;
  const root = "/?lang=" + lang;
  const other = fr ? "en" : "fr";
  const download = t("Télécharger le CV", "Download CV");

  useEffect(() => {
    try { sessionStorage.setItem("portfolio-language", lang); } catch { /* URL still carries the language. */ }
    document.documentElement.lang = lang;
    document.title = title + " | Marc Toubia · Pixels Creator";
    const meta = document.querySelector('meta[name="description"]');
    const original = meta?.getAttribute("content");
    meta?.setAttribute("content", description);
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    return () => {
      document.documentElement.lang = "en";
      if (original) meta?.setAttribute("content", original);
    };
  }, [lang, hash, pathname, search, description, title]);

  return <div className="pc">
    <a className="pc-skip" href="#content">{t("Aller au contenu", "Skip to content")}</a>
    <header className="pc-wrap pc-nav">
      <Link to={root} className="pc-logo"><img src={brandLogoUrl} alt="" width="40" height="40"/>Marc Toubia</Link>
      <nav>
        <Link to={root+"#work"}>{work}</Link>
        <Link to={root+"#about"}>{about}</Link>
        <Link to="/lab">Creative Lab</Link>
        <Link to={root+"#contact"}>Contact</Link>
      </nav>
      <Link lang={other} to={pathname+"?lang="+other+hash} aria-label={t("Switch to English", "Passer en français")}>{other.toUpperCase()}</Link>
      <a className="pc-pill" href={cv} download aria-label={download}>CV ↓</a>
    </header>
    <main id="content">
      {home && <>
        <section className="pc-wrap pc-hero">
          <div>
            <small><i/> {t("Ouvert aux opportunités", "Open to opportunities")} · France</small>
            <h1>Product Builder<br/><em>&amp; Creative Developer</em></h1>
            <p>{intro}</p>
            <div className="pc-row">
              <Link className="pc-pill" to={root+"#work"}>{t("Voir mes projets", "Explore work")} ↓</Link>
              <a href={cv} download>{download} ↓</a>
            </div>
          </div>
          <div className="pc-show">
            <Link to={path(featured.slug)} className={"pc-art "+featured.slug} aria-label={featured.name}>
              <Artwork key={featured.slug} item={featured} fr={fr} eager/>
            </Link>
            <div className="pc-row">
              <Link aria-live="polite" to={path(featured.slug)}>0{index+1} / {featured.name} ↗</Link>
              {[-1,1].map(n => <button key={n} aria-label={n < 0 ? t("Projet précédent","Previous project") : t("Projet suivant","Next project")}
                onClick={() => setIndex(i => (i+n+cases.length)%cases.length)}>{n < 0 ? "←" : "→"}</button>)}
            </div>
          </div>
        </section>
        <section id="work" className="pc-paper">
          <div className="pc-wrap">
            <h2>{t("Projets choisis", "Selected work")}</h2>
            <div className="pc-grid">
              {cases.map((item,i) => <Link className="pc-card" key={item.slug} to={path(item.slug)}>
                <div className={"pc-art "+item.slug}><Artwork item={item} fr={fr}/></div>
                <small>0{i+1} / {item[lang].field} · {item[lang].status}</small>
                <h3>{item.name} ↗</h3>
                <p>{item[lang].summary}</p>
                <span>{item.skills}</span>
              </Link>)}
            </div>
          </div>
        </section>
        <section className="pc-wrap pc-grid pc-block" id="about">
          <div><small>Pixels Creator Lab · {t("Depuis", "Since")} 2018</small>
            <h2>{t("Mon parcours", "About me")}</h2>
            <p>{t("Je suis Marc Toubia, designer et développeur basé à Salon-de-Provence. En Chine, j’ai travaillé directement avec des fabricants pour transformer mes dessins en produits vendus aux États-Unis.", "I’m Marc Toubia, a designer and developer based in Salon-de-Provence, France. In China, I worked directly with manufacturers to turn my sketches into products sold in the US.")}</p>
            <p>{t("J’y ai aussi animé des ateliers d’art et d’informatique pour enfants le samedi. Aujourd’hui, je cherche à rejoindre une équipe produit en France, sur place ou à distance.", "I also ran Saturday art and computer workshops for children there. I’m looking to join a product team in France and am open to relocation or remote work.")}</p>
            <p>{t("Français natif · Anglais courant · Mandarin intermédiaire", "Native French · Fluent English · Intermediate Mandarin")}</p>
          </div>
          <div className="pc-list">
            <h3>{t("Compétences", "Expertise")}</h3>
            {cases.map(item => <Link key={item.slug} to={path(item.slug)}>{item.skills} ↗</Link>)}
            <Link to="/my-stack">{t("Tous mes outils", "Full toolkit")} ↗</Link>
            <Link to="/threejs">Three.js Lab ↗</Link>
            <Link to="/figma">UX/UI · Figma ↗</Link>
          </div>
        </section>
      </>}
      {project && <article className="pc-wrap pc-block">
        <Link to={root+"#work"}>← {work}</Link>
        <h1>{project.name}</h1>
        <small>{project[lang].field} · {project[lang].status}</small>
        <div className="pc-grid pc-story">
          <div>
            <div className={"pc-art "+project.slug}>
              {project.video ? <video controls playsInline muted preload="none" poster={project.image}
                aria-label={project[lang].summary} src={project.video}/> :
                <Artwork key={project.slug} item={project} fr={fr} eager/>}
            </div>
            <p>{project.skills}</p>
          </div>
          <div>
            {(["challenge","approach","outcome"] as const).map((field,i) => <section key={field}>
              <h3>{(fr ? ["Le défi","Mon travail","Résultat"] : ["Challenge","My contribution","Result"])[i]}</h3>
              <p>{project[lang][field]}</p>
            </section>)}
            <div className="pc-row">{project.links.map(([label,url]) => <a key={url} href={url}>{label} ↗</a>)}</div>
          </div>
        </div>
      </article>}
      {missing && <section className="pc-wrap pc-block"><h1>404</h1>
        <p>{t("Cette page est introuvable.", "This page could not be found.")}</p>
        <Link className="pc-pill" to={root+"#work"}>← {work}</Link>
      </section>}
    </main>
    <footer id="contact" className="pc-wrap pc-block">
      <small>Contact · Salon-de-Provence</small>
      <h2><a href={"mailto:"+mail}>{mail} ↗</a></h2>
      <div className="pc-row">
        <a href="https://www.linkedin.com/in/marc-toubia-48b63397">LinkedIn ↗</a>
        <a href="https://github.com/MadarcSport">GitHub ↗</a>
        <a href={cv} download>{download} ↓</a>
      </div>
    </footer>
  </div>;
}
